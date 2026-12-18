import assert from "node:assert/strict";
import path from "node:path";
import { fileURLToPath } from "node:url";
import dotenv from "dotenv";
import { VectorStore } from "../rag/vectorStore.js";
import { HarshaAgentOrchestrator } from "../agent/orchestrator.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, "../..");

dotenv.config({ path: path.resolve(__dirname, "../.env") });
dotenv.config({ path: path.join(ROOT_DIR, ".env.local") });
dotenv.config({ path: path.join(ROOT_DIR, ".env") });

const GEMINI_API_KEY = (
  process.env.GEMINI_API_KEY ||
  process.env.GOOGLE_API_KEY ||
  process.env.VITE_GEMINI_API_KEY ||
  ""
).trim();

async function runEvaluation() {
  console.log("=== Harsha AI RAG & Agent Evaluation Suite ===");

  const store = new VectorStore({
    apiKey: GEMINI_API_KEY,
    embeddingModel: process.env.GEMINI_EMBEDDING_MODEL || "gemini-embedding-001",
  });

  const stats = await store.initialize({ forceReindex: false });
  console.log(`Indexed chunks: ${stats.totalChunks} | Semantic Embeddings: ${stats.hasSemanticEmbeddings}`);
  assert.ok(stats.totalChunks >= 20, "Expected at least 20 semantic knowledge chunks");

  const retrievalCases = [
    {
      name: "Education & CGPA retrieval",
      query: "Where is Harsha studying and what is his CGPA?",
      category: "education",
      expectSourceIncludes: "ANITS",
    },
    {
      name: "Agentic AI flagship project retrieval",
      query: "Explain Voice-of-Store Engine architecture and agents",
      category: "projects",
      expectSourceIncludes: "Voice-of-Store",
    },
    {
      name: "Internship experience retrieval",
      query: "Tell me about his startup internship at Gnan Tech Hub",
      category: "experience",
      expectSourceIncludes: "Gnan Tech Hub",
    },
    {
      name: "Hackathon & DSA achievements retrieval",
      query: "How many LeetCode problems and hackathon wins does he have?",
      category: "achievements",
      expectSourceIncludes: "Hackathons",
    },
    {
      name: "System design & distributed skills retrieval",
      query: "What is his system design, HLD, LLD, Kafka and Redis stack?",
      category: "skills",
      expectSourceIncludes: "Technical Skills",
    },
    {
      name: "Regression check: non-matching conversational sentence should not falsely score C language",
      query: "He is having a capable day of.",
      category: "all",
      assertFn: (results) => {
        if (results[0]?.id === "skill-programming" && results[0].score > 0.3) {
          throw new Error("False-positive match on Programming Languages for 'capable'");
        }
      },
    },
  ];

  let passed = 0;
  for (const tc of retrievalCases) {
    const results = await store.search(tc.query, { topK: 3, category: tc.category });
    if (tc.expectSourceIncludes) {
      const hit = results.some((r) => r.source.includes(tc.expectSourceIncludes));
      assert.ok(hit, `${tc.name} failed. Top sources: ${results.map((r) => r.source).join(", ")}`);
    }
    if (tc.assertFn) tc.assertFn(results);
    passed += 1;
    console.log(`PASS [RAG]: ${tc.name} (top: ${results[0]?.source || "none"}, score: ${results[0]?.score ?? 0})`);
  }

  if (GEMINI_API_KEY) {
    console.log("\n--- Running Live Multi-Turn LLM Agent & Context Retention Tests ---");
    const orchestrator = new HarshaAgentOrchestrator({
      vectorStore: store,
      apiKey: GEMINI_API_KEY,
      chatModel: process.env.GEMINI_CHAT_MODEL || "gemini-3.5-flash-lite",
    });

    const sessionId = `eval-${Date.now()}`;

    const t1 = await orchestrator.handleMessage({
      sessionId,
      message: "Tell me about Harsha's Voice-of-Store Engine project.",
    });
    assert.ok(t1.reply.length > 40, "Expected substantive LLM response");
    console.log(`PASS [Turn 1 - Project]: ${t1.reply.slice(0, 110)}...`);

    const t2 = await orchestrator.handleMessage({
      sessionId,
      message: "How does its multi-agent pipeline handle multilingual feedback?",
    });
    assert.ok(
      /agent|multilingual|code-mixed|feedback/i.test(t2.reply),
      "Follow-up turn should retain Voice-of-Store project context"
    );
    console.log(`PASS [Turn 2 - Follow-up Memory]: ${t2.reply.slice(0, 110)}...`);

    const t3 = await orchestrator.handleMessage({
      sessionId,
      message: "What about his PredictSense project?",
    });
    assert.ok(
      /not|don't|unable|couldn't|no record|isn't/i.test(t3.reply),
      "Agent must honestly state PredictSense is not in Harsha's verified portfolio"
    );
    console.log(`PASS [Turn 3 - Anti-Hallucination Check]: ${t3.reply.slice(0, 110)}...`);
    passed += 3;
  } else {
    console.log("\n[SKIPPED] Live LLM multi-turn tests skipped (no GEMINI_API_KEY in env).");
  }

  console.log(`\nEvaluation complete: ${passed} checks passed.`);
}

runEvaluation().catch((err) => {
  console.error("Evaluation failed:", err);
  process.exit(1);
});
