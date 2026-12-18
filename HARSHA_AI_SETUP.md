# Harsha AI — Autonomous Voice Recruiter Agent

End-to-end **LLM-powered Voice & Text Recruiter Agent** with semantic RAG, conversation memory, function-calling UI orchestration, and **Gemini Live API** real-time speech-to-speech interaction.

---

## 1. System Architecture

```text
Recruiter Voice / Text Input (Browser)
        │
        ├──[Text Mode]──► POST /api/chat (Express Backend)
        │                       │
        │                       ├──► Hybrid RAG Search (server/rag/vectorStore.js)
        │                       │      ├─ Gemini Embeddings (gemini-embedding-001)
        │                       │      ├─ Cosine Similarity + BM25 Whole-Token Rerank
        │                       │      └─ Metadata Filtering (projects, skills, exp, edu...)
        │                       │
        │                       ├──► Session Conversation Memory (30-min TTL)
        │                       └──► Gemini Agent Orchestrator + Tool Calling
        │                              └─ Returns Answer + Citations + UI Actions
        │
        └──[Real-Time Voice Mode]──► POST /api/voice/ephemeral-token
                                        │ (Server mints single-use AuthToken; GEMINI_API_KEY stays private)
                                        ▼
                               Browser Web Audio (16kHz PCM In / 24kHz PCM Out)
                                        │◄── WebSocket (Gemini Live API: gemini-3.8-live) ──►
                                        ├─ Server-side VAD & Barge-in Interruption
                                        ├─ Live Input/Output Audio Transcriptions
                                        └─ Live RAG Tool Calls -> POST /api/rag/search
```

---

## 2. Environment Variables

### Backend (`server/.env` — NEVER commit to Git)
Copy `server/.env.example` to `server/.env`:
```env
GEMINI_API_KEY=your_google_ai_studio_api_key
PORT=8787
CORS_ORIGIN=http://localhost:5173,https://harshaadapa7.github.io

GEMINI_CHAT_MODEL=gemini-3.5-flash-lite
GEMINI_LIVE_MODEL=gemini-3.8-live
GEMINI_EMBEDDING_MODEL=gemini-embedding-001

SESSION_TTL_MINUTES=30
RATE_LIMIT_MAX_PER_MIN=40
REINDEX_ADMIN_TOKEN=optional_secret_for_reindex_endpoint
```

### Frontend (`.env.local` — safe for public Vite build; NO secret keys)
Copy `.env.example` to `.env.local`:
```env
# Automatically defaults to http://localhost:8787 during local development.
# For production GitHub Pages, set this to your deployed backend URL:
VITE_API_BASE_URL=https://your-harsha-ai-backend.onrender.com
```

---

## 3. Local Setup & Running

1. **Install frontend & backend dependencies**:
   ```bash
   npm install
   npm install --prefix server
   ```
2. **Start the Harsha AI Backend (Terminal 1)**:
   ```bash
   node server/index.js
   ```
3. **Start the Vite Frontend (Terminal 2)**:
   ```bash
   npm run dev
   ```
4. **Run RAG & Multi-Turn Agent Evaluation Suite**:
   ```bash
   node server/tests/evaluate.js
   node server/tests/probe_api.js
   ```

---

## 4. Runtime Knowledge Updates (Zero Frontend Rebuild)
- Edit or add Markdown files inside `server/knowledge/docs/` (for example `career_goals_and_faq.md`).
- Trigger re-indexing on the running backend:
  ```bash
  curl -X POST http://localhost:8787/api/rag/reindex
  ```
- New semantic embeddings are generated and persisted to `server/data/vector_index.json` immediately.

---

## 5. Production Deployment Guide
1. **Deploy Backend (`server/`)** to Render, Railway, or Google Cloud Run:
   - Root directory / Start command: `npm install --prefix server && node server/index.js`
   - Add `GEMINI_API_KEY` and `CORS_ORIGIN=https://harshaadapa7.github.io` in your hosting dashboard secrets.
2. **Deploy Frontend (`dist/`)** to GitHub Pages:
   - Set `VITE_API_BASE_URL=https://your-deployed-backend-url` in `.env.local` (or GitHub Actions build env).
   - Run:
     ```bash
     npm run build
     npm run deploy
     ```
