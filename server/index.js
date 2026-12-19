import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import rateLimit from "express-rate-limit";
import { GoogleGenAI, Modality } from "@google/genai";
import { VectorStore } from "./rag/vectorStore.js";
import {
  HarshaAgentOrchestrator,
  HARSHA_AI_SYSTEM_PROMPT,
  AGENT_TOOL_DECLARATIONS,
} from "./agent/orchestrator.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, "..");

// Load server/.env first, then fallback to root .env.local / .env for convenience
dotenv.config({ path: path.join(__dirname, ".env") });
dotenv.config({ path: path.join(ROOT_DIR, ".env.local") });
dotenv.config({ path: path.join(ROOT_DIR, ".env") });

const PORT = Number(process.env.PORT || 8787);
const GEMINI_API_KEY = (
  process.env.GEMINI_API_KEY ||
  process.env.GOOGLE_API_KEY ||
  process.env.VITE_GEMINI_API_KEY ||
  ""
).trim();
const CHAT_MODEL = process.env.GEMINI_CHAT_MODEL || "gemini-3.5-flash-lite";
const LIVE_MODEL = process.env.GEMINI_LIVE_MODEL || "gemini-3.8-live";
const EMBEDDING_MODEL = process.env.GEMINI_EMBEDDING_MODEL || "gemini-embedding-001";
const SESSION_TTL_MINUTES = Number(process.env.SESSION_TTL_MINUTES || 30);
const RATE_LIMIT_MAX = Number(process.env.RATE_LIMIT_MAX_PER_MIN || 40);

const allowedOrigins = (
  process.env.CORS_ORIGIN ||
  `http://localhost:5173,http://127.0.0.1:5173,http://localhost:${PORT},http://127.0.0.1:${PORT},https://harshaadapa7.github.io`
)
  .split(",")
  .map((o) => o.trim())
  .filter(Boolean);

const app = express();

// Security headers & JSON limit
app.use((req, res, next) => {
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("X-Frame-Options", "DENY");
  res.setHeader("Referrer-Policy", "strict-origin-when-cross-origin");
  next();
});

app.use(
  cors({
    origin(origin, callback) {
      const isLocalLoopback =
        typeof origin === "string" &&
        /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/i.test(origin);

      if (!origin || isLocalLoopback || allowedOrigins.includes("*") || allowedOrigins.includes(origin)) {
        return callback(null, true);
      }
      return callback(new Error(`Origin ${origin} not allowed by CORS`));
    },
  })
);
app.use(express.json({ limit: "64kb" }));

// Rate limiter for API protection
const apiLimiter = rateLimit({
  windowMs: 60 * 1000,
  max: RATE_LIMIT_MAX,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: "Too many requests. Please wait a moment before continuing." },
});
app.use("/api/", apiLimiter);

// Request logging
app.use((req, res, next) => {
  const start = Date.now();
  res.on("finish", () => {
    console.log(`[${new Date().toISOString()}] ${req.method} ${req.originalUrl} -> ${res.statusCode} (${Date.now() - start}ms)`);
  });
  next();
});

const vectorStore = new VectorStore({
  apiKey: GEMINI_API_KEY,
  embeddingModel: EMBEDDING_MODEL,
});

const orchestrator = new HarshaAgentOrchestrator({
  vectorStore,
  apiKey: GEMINI_API_KEY,
  chatModel: CHAT_MODEL,
  sessionTtlMinutes: SESSION_TTL_MINUTES,
});

// Initialize RAG index on startup + precompute static voice seed snapshot
let cachedVoiceSeed = "";
const initPromise = vectorStore.initialize().then(async (stats) => {
  console.log(
    `[RAG] Initialized ${stats.totalChunks} semantic chunks | Semantic Embeddings: ${stats.hasSemanticEmbeddings} (${stats.embeddingModel})`
  );
  try {
    const coreChunks = await vectorStore.search(
      "Harsha Adapa overview internships projects skills education achievements",
      { topK: 6, category: "all" }
    );
    cachedVoiceSeed = coreChunks.map((c) => `[${c.source}]\n${c.text}`).join("\n\n");
  } catch (err) {
    console.warn("[Voice Seed] Precompute skipped:", err.message);
  }
  return stats;
});

const DIST_DIR = path.join(ROOT_DIR, "dist");
const HAS_DIST = fs.existsSync(path.join(DIST_DIR, "index.html"));

if (HAS_DIST) {
  app.use("/MY-PORTFOLIO", express.static(DIST_DIR));
}

app.get("/", async (_req, res) => {
  if (HAS_DIST) {
    return res.redirect("/MY-PORTFOLIO/");
  }
  await initPromise;
  res.type("html").send(`<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <title>Harsha AI Backend</title>
    <style>
      body { font-family: system-ui, sans-serif; background: #0b0f19; color: #f8fafc; display: flex; align-items: center; justify-content: center; min-height: 100vh; margin: 0; }
      .card { max-width: 560px; padding: 28px; border-radius: 16px; background: #111827; border: 1px solid rgba(56,189,248,0.3); }
      h1 { margin-top: 0; color: #38bdf8; font-size: 1.4rem; }
      code { background: rgba(255,255,255,0.08); padding: 2px 6px; border-radius: 6px; color: #a78bfa; }
      a { color: #38bdf8; }
      li { margin: 8px 0; color: #cbd5e1; }
    </style>
  </head>
  <body>
    <div class="card">
      <h1>Harsha AI Backend Server is Running</h1>
      <p>This port (<code>${PORT}</code>) hosts the RAG, Gemini Agent Orchestrator, and Ephemeral Live Voice API.</p>
      <ul>
        <li>Health JSON: <a href="/api/health">/api/health</a> (${vectorStore.chunks.length} indexed chunks)</li>
        <li>Local Portfolio UI: Run <code>npm run dev</code> and open <a href="http://localhost:5173">http://localhost:5173</a></li>
        <li>Live Portfolio URL: <a href="https://harshaadapa7.github.io/MY-PORTFOLIO/">https://harshaadapa7.github.io/MY-PORTFOLIO/</a></li>
      </ul>
    </div>
  </body>
</html>`);
});

app.get("/favicon.ico", (_req, res) => res.status(204).end());

app.get("/api/health", async (_req, res) => {
  await initPromise;
  res.json({
    ok: true,
    service: "Harsha AI Backend",
    geminiConfigured: Boolean(GEMINI_API_KEY),
    chatModel: CHAT_MODEL,
    liveModel: LIVE_MODEL,
    embeddingModel: vectorStore.embeddingModel,
    hasSemanticEmbeddings: vectorStore.hasSemanticEmbeddings,
    indexedChunks: vectorStore.chunks.length,
    lastIndexedAt: vectorStore.lastIndexedAt,
    activeSessions: orchestrator.sessions.size,
  });
});

app.post("/api/rag/search", async (req, res) => {
  try {
    await initPromise;
    const query = String(req.body?.query || "").trim();
    const category = String(req.body?.category || "all").trim();
    const topK = Math.min(10, Math.max(1, Number(req.body?.topK || 5)));

    if (!query || query.length > 500) {
      return res.status(400).json({ error: "Provide a valid search query (1-500 chars)." });
    }

    const results = await vectorStore.search(query, { topK, category });
    res.json({ query, category, results });
  } catch (err) {
    console.error("[RAG Search Error]", err);
    res.status(500).json({ error: err.message || "RAG search failed" });
  }
});

app.post("/api/rag/reindex", async (req, res) => {
  try {
    const adminToken = process.env.REINDEX_ADMIN_TOKEN;
    if (adminToken && req.headers["x-admin-token"] !== adminToken) {
      return res.status(403).json({ error: "Unauthorized reindex request." });
    }
    const stats = await vectorStore.initialize({ forceReindex: true });
    res.json({ ok: true, ...stats });
  } catch (err) {
    console.error("[RAG Reindex Error]", err);
    res.status(500).json({ error: err.message || "Reindex failed" });
  }
});

app.post("/api/chat", async (req, res) => {
  try {
    await initPromise;
    const sessionId = String(req.body?.sessionId || "").trim();
    const message = String(req.body?.message || "").trim();

    if (!sessionId || sessionId.length > 100) {
      return res.status(400).json({ error: "Valid sessionId is required." });
    }
    if (!message || message.length > 2000) {
      return res.status(400).json({ error: "Message must be between 1 and 2000 characters." });
    }
    if (!GEMINI_API_KEY) {
      return res.status(503).json({
        error: "Server GEMINI_API_KEY is not configured. Add it to server/.env or root .env.local.",
      });
    }

    const result = await orchestrator.handleMessage({ sessionId, message });
    res.json(result);
  } catch (err) {
    console.error("[Chat Error]", err);
    res.status(500).json({ error: err.message || "Agent failed to respond" });
  }
});

app.delete("/api/session/:sessionId", (req, res) => {
  const cleared = orchestrator.clearSession(req.params.sessionId);
  res.json({ ok: true, cleared });
});

/**
 * Mints a short-lived single-use Ephemeral Auth Token for direct browser WebSocket connection
 * to Gemini Live API (real-time speech-to-speech with VAD & barge-in), keeping GEMINI_API_KEY private.
 */
app.post("/api/voice/ephemeral-token", async (_req, res) => {
  try {
    await initPromise;
    if (!GEMINI_API_KEY) {
      return res.status(503).json({
        error: "Server GEMINI_API_KEY is not configured for Live Voice tokens.",
      });
    }

    const voiceSeed =
      cachedVoiceSeed ||
      vectorStore.chunks
        .slice(0, 6)
        .map((c) => `[${c.source}]\n${c.text}`)
        .join("\n\n");

    const ai = new GoogleGenAI({
      apiKey: GEMINI_API_KEY,
      apiVersion: "v1alpha",
    });

    const liveSystemInstruction =
      `${HARSHA_AI_SYSTEM_PROMPT}\n\n` +
      `VOICE CONVERSATION GUIDELINES:\n` +
      `- Speak naturally in crisp, conversational 2-4 sentence answers unless asked for a deep technical dive.\n` +
      `- Always call 'search_harsha_knowledge' whenever you need exact project architectures, skills, certifications, or details not in the summary below.\n\n` +
      `INITIAL CONTEXT SNAPSHOT:\n${voiceSeed}`;

    const liveCandidates = Array.from(
      new Set([
        LIVE_MODEL,
        "gemini-3.8-live",
        "gemini-3.1-flash-live-preview",
        "gemini-2.5-flash-native-audio-preview-12-2025",
      ])
    );

    let token = null;
    let selectedLiveModel = LIVE_MODEL;
    let lastErr = null;

    for (const candidateLiveModel of liveCandidates) {
      try {
        token = await ai.authTokens.create({
          config: {
            uses: 1,
            liveConnectConstraints: {
              model: candidateLiveModel,
              config: {
                responseModalities: [Modality.AUDIO],
                inputAudioTranscription: {},
                outputAudioTranscription: {},
                systemInstruction: liveSystemInstruction,
                tools: [{ functionDeclarations: AGENT_TOOL_DECLARATIONS }],
              },
            },
          },
        });
        selectedLiveModel = candidateLiveModel;
        break;
      } catch (err) {
        lastErr = err;
        console.warn(`[Live Token] Model ${candidateLiveModel} failed: ${err.message}`);
      }
    }

    if (!token) {
      throw lastErr || new Error("Unable to mint ephemeral Live API token for any model.");
    }

    res.json({
      token: token.name,
      expireTime: token.expireTime || null,
      model: selectedLiveModel,
    });
  } catch (err) {
    console.error("[Ephemeral Token Error]", err);
    res.status(500).json({ error: err.message || "Failed to mint ephemeral voice token" });
  }
});

app.listen(PORT, () => {
  console.log(`Harsha AI Backend listening on http://localhost:${PORT}`);
});
