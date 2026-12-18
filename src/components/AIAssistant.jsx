import { useState, useRef, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FiX,
  FiSend,
  FiMic,
  FiMicOff,
  FiPhoneCall,
  FiPhoneOff,
  FiZap,
  FiTrash2,
  FiSettings,
  FiCheck,
  FiVolumeX,
  FiRefreshCw,
} from "react-icons/fi";
import profile from "../assets/profile.jpg";
import { projectsData } from "../data/projects";
import {
  fetchBackendHealth,
  sendChatMessage,
  resetSessionId,
  getApiBaseUrl,
  setApiBaseUrl,
} from "../utils/harshaApiClient";
import { GeminiLiveVoiceSession } from "../utils/liveVoiceClient";

function renderFormattedText(text) {
  return String(text || "")
    .split("\n")
    .map((line, lineIdx) => {
      const parts = line.split(/(\*\*[^*]+\*\*|`[^`]+`)/g);
      return (
        <p key={lineIdx} className="ai-msg-line">
          {parts.map((part, pIdx) => {
            if (part.startsWith("**") && part.endsWith("**")) {
              return <strong key={pIdx}>{part.slice(2, -2)}</strong>;
            }
            if (part.startsWith("`") && part.endsWith("`")) {
              return (
                <code key={pIdx} className="ai-inline-code">
                  {part.slice(1, -1)}
                </code>
              );
            }
            return <span key={pIdx}>{part}</span>;
          })}
        </p>
      );
    });
}

function formatToolLabel(tool) {
  if (tool.name === "search_harsha_knowledge")
    return `RAG Search: "${tool.args?.query || ""}"`;
  if (tool.name === "fetch_live_github_repos") return "Fetched Live GitHub Repos";
  if (tool.name === "navigate_to_section") return `Scrolled to #${tool.args?.sectionId}`;
  if (tool.name === "open_project_architecture")
    return `Opened Architecture: ${tool.args?.projectId}`;
  if (tool.name === "open_ats_resume") return "Opened ATS Resume";
  return tool.name;
}

const WELCOME_MESSAGE = {
  id: "welcome-1",
  role: "assistant",
  text:
    "Hey! Welcome to Harsha's portfolio. I'm **Harsha AI**, his AI representative. I can walk you through Harsha's professional journey, technical skills, Agentic AI projects, internships, and achievements. Click **Start Voice Conversation** to talk naturally, or ask anything below.",
  sources: ["Harsha AI • RAG + Live Voice Agent"],
};

export default function AIAssistant({
  isOpen,
  setIsOpen,
  autoVoiceNonce,
  actionHandlers,
}) {
  const [health, setHealth] = useState(null);
  const [showWelcomeCard, setShowWelcomeCard] = useState(true);
  const [showSettings, setShowSettings] = useState(false);
  const [draftBackendUrl, setDraftBackendUrl] = useState(() => getApiBaseUrl());

  const [messages, setMessages] = useState([WELCOME_MESSAGE]);
  const [input, setInput] = useState("");
  const [isThinking, setIsThinking] = useState(false);

  // Real-time Gemini Live Voice states
  const [voiceState, setVoiceState] = useState("disconnected"); // disconnected | connecting | listening | thinking | speaking | reconnecting | error
  const [isMuted, setIsMuted] = useState(false);
  const [micVolume, setMicVolume] = useState(0);
  const [liveUserDraft, setLiveUserDraft] = useState("");
  const [liveAgentDraft, setLiveAgentDraft] = useState("");
  const [voiceError, setVoiceError] = useState("");

  const scrollEndRef = useRef(null);
  const voiceClientRef = useRef(null);
  const msgIdRef = useRef(2);
  const userDraftRef = useRef("");
  const agentDraftRef = useRef("");

  const refreshHealth = useCallback(async () => {
    const h = await fetchBackendHealth();
    setHealth(h);
    return h;
  }, []);

  useEffect(() => {
    refreshHealth();
  }, [refreshHealth]);

  useEffect(() => {
    scrollEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isThinking, liveUserDraft, liveAgentDraft, isOpen]);

  useEffect(() => {
    return () => {
      voiceClientRef.current?.disconnect();
    };
  }, []);

  const executeClientActions = useCallback(
    (actions = []) => {
      for (const act of actions) {
        if (act.name === "navigate_to_section" && act.args?.sectionId) {
          actionHandlers?.navigateToSection?.(act.args.sectionId);
        } else if (act.name === "open_project_architecture" && act.args?.projectId) {
          const proj = projectsData.find((p) => p.id === act.args.projectId);
          if (proj) actionHandlers?.openProjectModal?.(proj);
        } else if (act.name === "open_ats_resume") {
          actionHandlers?.openATSResume?.();
        }
      }
    },
    [actionHandlers]
  );

  const flushLiveTurnToTranscript = useCallback(() => {
    const uText = userDraftRef.current.trim();
    const aText = agentDraftRef.current.trim();
    if (!uText && !aText) return;

    const additions = [];
    if (uText) {
      msgIdRef.current += 1;
      additions.push({ id: `vu-${msgIdRef.current}`, role: "user", text: uText, viaVoice: true });
    }
    if (aText) {
      msgIdRef.current += 1;
      additions.push({
        id: `va-${msgIdRef.current}`,
        role: "assistant",
        text: aText,
        viaVoice: true,
        sources: ["Gemini Live Voice • RAG Grounded"],
      });
    }

    setMessages((prev) => [...prev, ...additions]);
    userDraftRef.current = "";
    agentDraftRef.current = "";
    setLiveUserDraft("");
    setLiveAgentDraft("");
  }, []);

  const startVoiceConversation = useCallback(async () => {
    setIsOpen(true);
    setShowWelcomeCard(false);
    setVoiceError("");

    if (voiceClientRef.current) {
      voiceClientRef.current.disconnect();
    }

    const client = new GeminiLiveVoiceSession({
      actionHandlers,
      onStateChange: (nextState) => {
        setVoiceState(nextState);
        if (nextState === "disconnected") {
          setMicVolume(0);
          flushLiveTurnToTranscript();
        }
      },
      onVolumeLevel: (vol) => setMicVolume(vol),
      onUserTranscript: (chunk) => {
        userDraftRef.current = `${userDraftRef.current} ${chunk}`.trim();
        setLiveUserDraft(userDraftRef.current);
      },
      onAgentTranscript: (chunk) => {
        agentDraftRef.current = `${agentDraftRef.current}${chunk}`;
        setLiveAgentDraft(agentDraftRef.current);
      },
      onTurnComplete: () => {
        flushLiveTurnToTranscript();
      },
      onToolExecuted: (tool) => {
        msgIdRef.current += 1;
        setMessages((prev) => [
          ...prev,
          {
            id: `vt-${msgIdRef.current}`,
            role: "system-tool",
            tool,
          },
        ]);
      },
      onError: (errMsg) => {
        setVoiceError(errMsg);
      },
    });

    voiceClientRef.current = client;
    setIsMuted(false);
    try {
      await client.connect();
    } catch {
      // handled in onError/onStateChange
    }
  }, [actionHandlers, flushLiveTurnToTranscript, setIsOpen]);

  const stopVoiceConversation = useCallback(() => {
    flushLiveTurnToTranscript();
    voiceClientRef.current?.disconnect();
    voiceClientRef.current = null;
    setVoiceState("disconnected");
    setMicVolume(0);
  }, [flushLiveTurnToTranscript]);

  // Allow Hero button ("Talk to Harsha AI" / "Live Voice AI") to open & trigger voice on explicit user click
  useEffect(() => {
    if (autoVoiceNonce) {
      startVoiceConversation();
    }
  }, [autoVoiceNonce, startVoiceConversation]);

  const handleToggleMute = () => {
    const next = !isMuted;
    setIsMuted(next);
    voiceClientRef.current?.setMuted(next);
  };

  const handleInterruptSpeech = () => {
    voiceClientRef.current?.interruptPlayback();
    setVoiceState("listening");
  };

  const handleSendText = async (e) => {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed || isThinking) return;

    msgIdRef.current += 1;
    setMessages((prev) => [
      ...prev,
      { id: `u-${msgIdRef.current}`, role: "user", text: trimmed },
    ]);
    setInput("");

    // If a live voice session is active, send text directly into the active session for unified memory!
    if (voiceClientRef.current?.isConnected) {
      const sent = voiceClientRef.current.sendText(trimmed);
      if (sent) return;
    }

    setIsThinking(true);
    try {
      const res = await sendChatMessage(trimmed);
      executeClientActions(res.clientActions || []);

      msgIdRef.current += 1;
      setMessages((prev) => [
        ...prev,
        {
          id: `a-${msgIdRef.current}`,
          role: "assistant",
          text: res.reply,
          sources: res.sources || [],
          executedTools: res.executedTools || [],
        },
      ]);
    } catch (err) {
      msgIdRef.current += 1;
      setMessages((prev) => [
        ...prev,
        {
          id: `err-${msgIdRef.current}`,
          role: "assistant",
          isError: true,
          text:
            `Unable to reach the Harsha AI RAG backend (${err.message}).\n\n` +
            `Run \`npm run server\` locally or configure your deployed backend URL in **⚙️ Settings**.`,
          sources: ["Connection Diagnostic"],
        },
      ]);
    } finally {
      setIsThinking(false);
    }
  };

  const handleResetConversation = () => {
    stopVoiceConversation();
    resetSessionId();
    setMessages([WELCOME_MESSAGE]);
    setVoiceError("");
  };

  const handleSaveBackendUrl = async (e) => {
    e.preventDefault();
    setApiBaseUrl(draftBackendUrl);
    await refreshHealth();
    setShowSettings(false);
  };

  const isVoiceLive =
    voiceState === "listening" ||
    voiceState === "speaking" ||
    voiceState === "thinking" ||
    voiceState === "connecting" ||
    voiceState === "reconnecting";

  const statusLabel = isVoiceLive
    ? `Live Voice • ${voiceState.charAt(0).toUpperCase() + voiceState.slice(1)}`
    : health?.ok
    ? `RAG + Gemini Ready (${health.indexedChunks} chunks)`
    : "Backend Offline";

  return (
    <>
      {/* FLOATING INITIALIZATION GREETING CARD + VOICE ORB LAUNCHER */}
      <AnimatePresence>
        {!isOpen && (
          <div className="harsha-ai-dock">
            {showWelcomeCard && (
              <motion.div
                className="harsha-welcome-toast glass-card"
                initial={{ opacity: 0, y: 16, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 10, scale: 0.95 }}
                transition={{ duration: 0.35, delay: 0.5 }}
              >
                <div className="welcome-toast-top">
                  <span className="welcome-badge">
                    <span className="pulse-dot"></span> Harsha AI Ready
                  </span>
                  <button
                    type="button"
                    className="welcome-dismiss-btn"
                    onClick={() => setShowWelcomeCard(false)}
                    aria-label="Dismiss greeting"
                  >
                    <FiX />
                  </button>
                </div>
                <p>
                  "Hey! Welcome to Harsha's portfolio. I'm <strong>Harsha AI</strong>. Start a voice conversation or ask anything about his projects, internships, and skills."
                </p>
                <div className="welcome-toast-actions">
                  <button
                    type="button"
                    className="welcome-voice-btn"
                    onClick={startVoiceConversation}
                  >
                    <FiPhoneCall /> Start Voice Conversation
                  </button>
                  <button
                    type="button"
                    className="welcome-text-btn"
                    onClick={() => {
                      setShowWelcomeCard(false);
                      setIsOpen(true);
                    }}
                  >
                    Open Chat
                  </button>
                </div>
              </motion.div>
            )}

            <motion.button
              type="button"
              className="ai-fab-launcher"
              initial={{ opacity: 0, scale: 0.85, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.85, y: 20 }}
              onClick={() => {
                setShowWelcomeCard(false);
                setIsOpen(true);
              }}
              aria-label="Open Harsha AI Voice Recruiter Agent"
            >
              <div className="ai-fab-avatar-wrap">
                <img src={profile} alt="Harsha AI" className="ai-fab-avatar" />
                <span className={`ai-fab-online-dot ${health?.ok ? "ok" : "warn"}`}></span>
              </div>
              <div className="ai-fab-text">
                <span className="ai-fab-title">
                  <FiZap /> Harsha AI
                </span>
                <span className="ai-fab-sub">
                  {health?.ok ? "Voice & RAG Recruiter Agent" : "Connect Backend"}
                </span>
              </div>
            </motion.button>
          </div>
        )}
      </AnimatePresence>

      {/* EXPANDED HARSHA AI INTERFACE */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="ai-copilot-window glass-card"
            initial={{ opacity: 0, y: 28, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 28, scale: 0.94 }}
            transition={{ duration: 0.25 }}
          >
            {/* HEADER */}
            <div className="ai-copilot-header">
              <div className="ai-header-identity">
                <div className={`ai-avatar-ring ${voiceState === "speaking" ? "speaking" : ""}`}>
                  <img src={profile} alt="Harsha AI" />
                </div>
                <div>
                  <h4>
                    Harsha AI{" "}
                    <span className={`ai-badge-live ${health?.ok || isVoiceLive ? "live" : "fallback"}`}>
                      {isVoiceLive ? "LIVE VOICE" : health?.ok ? "RAG + LLM" : "Offline"}
                    </span>
                  </h4>
                  <p>{statusLabel}</p>
                </div>
              </div>

              <div className="ai-header-controls">
                <button
                  type="button"
                  className={`ai-ctrl-btn ${showSettings ? "active" : ""}`}
                  onClick={() => setShowSettings(!showSettings)}
                  title="Backend Server Settings"
                >
                  <FiSettings />
                </button>
                <button
                  type="button"
                  className="ai-ctrl-btn"
                  onClick={handleResetConversation}
                  title="New Conversation Session"
                >
                  <FiTrash2 />
                </button>
                <button
                  type="button"
                  className="ai-ctrl-btn close"
                  onClick={() => setIsOpen(false)}
                  aria-label="Minimize Harsha AI"
                >
                  <FiX />
                </button>
              </div>
            </div>

            {/* BACKEND URL SETTINGS */}
            <AnimatePresence>
              {showSettings && (
                <motion.form
                  className="ai-settings-drawer"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  onSubmit={handleSaveBackendUrl}
                >
                  <div className="ai-settings-title">Harsha AI Backend Server</div>
                  <p className="ai-settings-hint">
                    Your <code>GEMINI_API_KEY</code> stays private on the server. Set your local or deployed backend URL:
                  </p>
                  <div className="ai-settings-row">
                    <input
                      type="url"
                      className="ai-settings-input"
                      placeholder="http://localhost:8787 or https://your-backend.onrender.com"
                      value={draftBackendUrl}
                      onChange={(e) => setDraftBackendUrl(e.target.value)}
                    />
                    <button type="submit" className="ai-settings-save">
                      <FiCheck /> Save
                    </button>
                  </div>
                  <div className="ai-health-mini">
                    Status: <strong>{health?.ok ? `Connected (${health.chatModel})` : health?.reason || "Disconnected"}</strong>
                    <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
                      {!health?.ok && (
                        <button
                          type="button"
                          onClick={async () => {
                            setDraftBackendUrl("http://localhost:8787");
                            setApiBaseUrl("http://localhost:8787");
                            await refreshHealth();
                          }}
                          className="mini-refresh-btn"
                        >
                          Use Localhost:8787
                        </button>
                      )}
                      <button type="button" onClick={refreshHealth} className="mini-refresh-btn">
                        <FiRefreshCw /> Retry
                      </button>
                    </div>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>

            {/* ANIMATED VOICE ORB & REAL-TIME VOICE CONTROLS */}
            <div className={`voice-orb-stage ${voiceState}`}>
              <div
                className={`voice-orb ${voiceState}`}
                style={{
                  transform:
                    voiceState === "listening" && !isMuted
                      ? `scale(${1 + micVolume * 0.22})`
                      : undefined,
                }}
              >
                <div className="orb-inner-waves">
                  <span></span>
                  <span></span>
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
              </div>

              <div className="voice-stage-info">
                <span className="voice-stage-title">
                  {voiceState === "disconnected" && "Autonomous Voice Recruiter"}
                  {voiceState === "connecting" && "Minting secure ephemeral voice token..."}
                  {voiceState === "listening" && (isMuted ? "Microphone Muted" : "Listening — speak naturally...")}
                  {voiceState === "thinking" && "Searching RAG & reasoning..."}
                  {voiceState === "speaking" && "Harsha AI is speaking (speak anytime to interrupt)"}
                  {voiceState === "reconnecting" && "Reconnecting Live Voice session..."}
                  {voiceState === "error" && "Voice connection unavailable"}
                </span>

                <div className="voice-stage-controls">
                  {!isVoiceLive ? (
                    <button
                      type="button"
                      className="voice-pill-btn start"
                      onClick={startVoiceConversation}
                    >
                      <FiPhoneCall /> Start Voice Conversation
                    </button>
                  ) : (
                    <>
                      <button
                        type="button"
                        className={`voice-pill-btn ${isMuted ? "muted" : "active"}`}
                        onClick={handleToggleMute}
                      >
                        {isMuted ? <FiMicOff /> : <FiMic />} {isMuted ? "Unmute" : "Mute"}
                      </button>

                      {voiceState === "speaking" && (
                        <button
                          type="button"
                          className="voice-pill-btn interrupt"
                          onClick={handleInterruptSpeech}
                        >
                          <FiVolumeX /> Interrupt
                        </button>
                      )}

                      <button
                        type="button"
                        className="voice-pill-btn end"
                        onClick={stopVoiceConversation}
                      >
                        <FiPhoneOff /> End Voice
                      </button>
                    </>
                  )}
                </div>
              </div>
            </div>

            {voiceError && (
              <div className="ai-voice-error-bar">
                <span>{voiceError}</span>
                {voiceError.includes("Backend URL") && (
                  <button
                    type="button"
                    className="voice-inline-fix-btn"
                    onClick={async () => {
                      setDraftBackendUrl("http://localhost:8787");
                      setApiBaseUrl("http://localhost:8787");
                      const h = await refreshHealth();
                      if (h?.ok) {
                        setVoiceError("");
                        startVoiceConversation();
                      } else {
                        setShowSettings(true);
                      }
                    }}
                  >
                    Connect Localhost:8787
                  </button>
                )}
              </div>
            )}

            {/* CONVERSATION TRANSCRIPT */}
            <div className="ai-copilot-messages">
              {messages.map((msg) => {
                if (msg.role === "system-tool") {
                  return (
                    <div key={msg.id} className="ai-tool-event-line">
                      <FiZap /> {formatToolLabel(msg.tool)}
                    </div>
                  );
                }

                return (
                  <div key={msg.id} className={`ai-msg-row ${msg.role}`}>
                    {msg.role === "assistant" && (
                      <img src={profile} alt="Harsha AI" className="ai-msg-thumb" />
                    )}
                    <div className={`ai-msg-bubble ${msg.role} ${msg.isError ? "error-bubble" : ""}`}>
                      {msg.executedTools && msg.executedTools.length > 0 && (
                        <div className="ai-tools-executed">
                          {msg.executedTools.map((tool, tIdx) => (
                            <span key={tIdx} className="ai-tool-badge">
                              <FiZap /> {formatToolLabel(tool)}
                            </span>
                          ))}
                        </div>
                      )}

                      {renderFormattedText(msg.text)}

                      {msg.role === "assistant" && msg.sources && msg.sources.length > 0 && (
                        <div className="ai-msg-footer">
                          <span className="ai-source-label">
                            Sources: {msg.sources.slice(0, 3).join(" • ")}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}

              {liveUserDraft && (
                <div className="ai-msg-row user">
                  <div className="ai-msg-bubble user draft-bubble">{liveUserDraft}...</div>
                </div>
              )}

              {liveAgentDraft && (
                <div className="ai-msg-row assistant">
                  <img src={profile} alt="Harsha AI" className="ai-msg-thumb" />
                  <div className="ai-msg-bubble assistant draft-bubble">
                    {renderFormattedText(liveAgentDraft)}
                  </div>
                </div>
              )}

              {isThinking && (
                <div className="ai-msg-row assistant">
                  <img src={profile} alt="Harsha AI" className="ai-msg-thumb" />
                  <div className="ai-msg-bubble assistant ai-thinking-bubble">
                    <span className="thinking-dots">
                      <span></span>
                      <span></span>
                      <span></span>
                    </span>
                    <span>Retrieving RAG context & reasoning...</span>
                  </div>
                </div>
              )}

              <div ref={scrollEndRef} />
            </div>

            {/* TEXT INTERACTION FALLBACK */}
            <form className="ai-copilot-input-bar" onSubmit={handleSendText}>
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask any open-ended recruiter or technical question..."
                className="ai-text-input"
              />

              <button type="submit" className="ai-send-btn" disabled={!input.trim() || isThinking}>
                <FiSend />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
