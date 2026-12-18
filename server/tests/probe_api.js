import assert from "node:assert/strict";
import { spawn } from "node:child_process";

const port = 8799;
const proc = spawn("node", ["server/index.js"], {
  env: { ...process.env, PORT: String(port) },
  stdio: ["ignore", "pipe", "pipe"],
});

proc.stdout.on("data", (d) => process.stdout.write(`[srv] ${d}`));
proc.stderr.on("data", (d) => process.stderr.write(`[srv-err] ${d}`));

async function waitForHealth() {
  for (let i = 0; i < 30; i += 1) {
    try {
      const res = await fetch(`http://127.0.0.1:${port}/api/health`);
      if (res.ok) return res.json();
    } catch {
      // retry
    }
    await new Promise((r) => setTimeout(r, 300));
  }
  throw new Error("Server failed to start within timeout");
}

try {
  const health = await waitForHealth();
  const rootRes = await fetch(`http://127.0.0.1:${port}/`);
  assert.equal(rootRes.status, 200);
  console.log("HEALTH:", JSON.stringify(health));
  assert.equal(health.ok, true);
  assert.equal(health.geminiConfigured, true);

  const ragRes = await fetch(`http://127.0.0.1:${port}/api/rag/search`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ query: "LangGraph multi-agent projects", category: "projects", topK: 2 }),
  });
  const ragData = await ragRes.json();
  console.log("RAG SEARCH:", ragData.results?.map((r) => `${r.source} (${r.score})`));
  assert.ok(ragRes.ok && ragData.results.length > 0);

  const chatRes = await fetch(`http://127.0.0.1:${port}/api/chat`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      sessionId: "probe-session-1",
      message: "How strong is Harsha's backend and distributed systems background?",
    }),
  });
  const chatData = await chatRes.json();
  console.log("CHAT STATUS:", chatRes.status, "| SOURCES:", chatData.sources);
  assert.ok(chatRes.ok && chatData.reply.length > 40);

  const voiceRes = await fetch(`http://127.0.0.1:${port}/api/voice/ephemeral-token`, {
    method: "POST",
    headers: { Origin: `http://localhost:${port}` },
  });
  const voiceData = await voiceRes.json();
  console.log("EPHEMERAL VOICE TOKEN:", voiceRes.status, "| MODEL:", voiceData.model, "| HAS TOKEN:", Boolean(voiceData.token));
  assert.ok(voiceRes.ok && voiceData.token);

  console.log("ALL ENDPOINT PROBES PASSED!");
} finally {
  proc.kill();
}
