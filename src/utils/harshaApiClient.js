/**
 * API client for the Harsha AI Express + RAG + Gemini Orchestrator backend.
 */

const STORAGE_BACKEND_URL = "harsha_ai_backend_url";
const STORAGE_SESSION_ID = "harsha_ai_session_id";
const DEFAULT_PROD_BACKEND_URL = "https://my-portfolio-1-xh76.onrender.com";

export function getApiBaseUrl() {
  const stored =
    typeof window !== "undefined" ? (localStorage.getItem(STORAGE_BACKEND_URL) || "").trim() : "";
  if (stored) return stored.replace(/\/+$/, "");

  const envUrl = (import.meta.env.VITE_API_BASE_URL || "").trim();
  if (envUrl) return envUrl.replace(/\/+$/, "");

  if (typeof window !== "undefined" && /^(localhost|127\.0\.0\.1)$/i.test(window.location.hostname)) {
    return "http://localhost:8787";
  }

  return DEFAULT_PROD_BACKEND_URL;
}

export function setApiBaseUrl(url) {
  if (typeof window === "undefined") return;
  const cleaned = String(url || "").trim().replace(/\/+$/, "");
  if (cleaned) localStorage.setItem(STORAGE_BACKEND_URL, cleaned);
  else localStorage.removeItem(STORAGE_BACKEND_URL);
}

export function getSessionId() {
  if (typeof window === "undefined") return "ssr-session";
  let sid = sessionStorage.getItem(STORAGE_SESSION_ID);
  if (!sid) {
    sid = `recruiter-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
    sessionStorage.setItem(STORAGE_SESSION_ID, sid);
  }
  return sid;
}

export function resetSessionId() {
  if (typeof window === "undefined") return "ssr-session";
  const old = sessionStorage.getItem(STORAGE_SESSION_ID);
  const base = getApiBaseUrl();
  if (old && base) {
    fetch(`${base}/api/session/${encodeURIComponent(old)}`, { method: "DELETE" }).catch(() => {});
  }
  const sid = `recruiter-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
  sessionStorage.setItem(STORAGE_SESSION_ID, sid);
  return sid;
}

export async function fetchBackendHealth() {
  const base = getApiBaseUrl();
  if (!base) {
    return { ok: false, reason: "NO_BACKEND_URL" };
  }
  try {
    const res = await fetch(`${base}/api/health`);
    if (!res.ok) return { ok: false, reason: `HTTP_${res.status}` };
    return await res.json();
  } catch (err) {
    return { ok: false, reason: err.message || "UNREACHABLE" };
  }
}

export async function sendChatMessage(message) {
  const base = getApiBaseUrl();
  if (!base) {
    throw new Error("Backend URL not configured. Start the local server or set Backend URL in ⚙️.");
  }
  const res = await fetch(`${base}/api/chat`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      sessionId: getSessionId(),
      message,
    }),
  });
  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.error || `Backend HTTP ${res.status}`);
  }
  return data;
}

export async function searchKnowledgeRAG(query, category = "all", topK = 5) {
  const base = getApiBaseUrl();
  if (!base) {
    throw new Error("Backend URL not configured.");
  }
  const res = await fetch(`${base}/api/rag/search`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ query, category, topK }),
  });
  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.error || `RAG HTTP ${res.status}`);
  }
  return data;
}

export async function mintEphemeralVoiceToken() {
  const base = getApiBaseUrl();
  if (!base) {
    throw new Error("Backend URL not configured for Live Voice tokens.");
  }
  const res = await fetch(`${base}/api/voice/ephemeral-token`, {
    method: "POST",
  });
  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.error || `Voice token HTTP ${res.status}`);
  }
  return data;
}
