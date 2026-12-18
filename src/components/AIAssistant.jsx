import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FiX,
  FiSend,
  FiVolume2,
  FiVolumeX,
  FiMic,
  FiMicOff,
  FiZap,
  FiArrowUpRight,
  FiTrash2,
  FiSettings,
  FiKey,
  FiCheck,
} from "react-icons/fi";
import profile from "../assets/profile.jpg";
import { generateAIResponse } from "../utils/aiResponder";
import {
  GeminiPortfolioAgent,
  getAgentConnectionConfig,
  saveAgentConnectionConfig,
  DEFAULT_GEMINI_MODEL,
} from "../utils/geminiAgent";
import { speakText, stopSpeaking } from "../utils/speechEngine";

const STARTER_PROMPTS = [
  "Why should we hire Harsha for an AI Engineer role?",
  "Open the Voice-of-Store Engine architecture and explain it",
  "Summarize his 3 internships & startup impact",
  "Check his live GitHub repos and latest commits",
  "Show his ATS resume and hackathon wins",
  "Play his technical voice self-introduction",
];

function renderFormattedText(text) {
  return text.split("\n").map((line, lineIdx) => {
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
  if (tool.name === "navigate_to_section") return `Navigated to #${tool.args.sectionId}`;
  if (tool.name === "open_project_architecture")
    return `Opened Architecture: ${tool.args.projectId}`;
  if (tool.name === "fetch_live_github_repos") return "Fetched Live GitHub API";
  if (tool.name === "trigger_voice_self_intro")
    return `Triggered Portrait Intro (${tool.args.mode || "quick"})`;
  if (tool.name === "open_ats_resume") return "Opened ATS Resume Viewer";
  return tool.name;
}

export default function AIAssistant({ isOpen, setIsOpen, actionHandlers }) {
  const [connCfg, setConnCfg] = useState(() => getAgentConnectionConfig());
  const [showSettings, setShowSettings] = useState(false);
  const [draftKey, setDraftKey] = useState(() => connCfg.apiKey || "");
  const [draftProxy, setDraftProxy] = useState(() => connCfg.proxyUrl || "");
  const [draftModel, setDraftModel] = useState(() => connCfg.model || DEFAULT_GEMINI_MODEL);

  const [messages, setMessages] = useState([
    {
      id: "welcome",
      role: "assistant",
      text:
        "Hi! I'm **Harsha's Gemini Portfolio Agent**. I have end-to-end access to Harsha's entire resume, projects, system architectures, internships, certifications, and live GitHub repositories—and I can navigate the site or open diagrams on request.",
      source:
        connCfg.mode === "local-fallback"
          ? "Local Resume Fallback (Connect Gemini Key for Full Agent)"
          : `Gemini Agent (${connCfg.model})`,
      sectionHref: "#about",
      followUps: STARTER_PROMPTS.slice(0, 4),
    },
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [voiceOutput, setVoiceOutput] = useState(true);
  const [isSpeakingReply, setIsSpeakingReply] = useState(false);
  const [isListening, setIsListening] = useState(false);

  const scrollEndRef = useRef(null);
  const recognitionRef = useRef(null);
  const agentRef = useRef(null);
  const msgIdRef = useRef(1);

  if (!agentRef.current) {
    agentRef.current = new GeminiPortfolioAgent();
  }

  const speechRecSupported =
    typeof window !== "undefined" &&
    ("SpeechRecognition" in window || "webkitSpeechRecognition" in window);

  useEffect(() => {
    scrollEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isOpen, isLoading]);

  useEffect(() => {
    return () => {
      stopSpeaking();
      recognitionRef.current?.stop?.();
    };
  }, []);

  const handleClose = () => {
    stopSpeaking();
    setIsSpeakingReply(false);
    setIsOpen(false);
  };

  const handleSaveSettings = (e) => {
    e.preventDefault();
    saveAgentConnectionConfig({
      apiKey: draftKey,
      proxyUrl: draftProxy,
      model: draftModel,
    });
    const updated = getAgentConnectionConfig();
    setConnCfg(updated);
    agentRef.current.resetSession();
    setShowSettings(false);
  };

  const askQuestion = async (questionText) => {
    const trimmed = questionText.trim();
    if (!trimmed || isLoading) return;

    msgIdRef.current += 1;
    const userMsg = {
      id: `u-${msgIdRef.current}`,
      role: "user",
      text: trimmed,
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsLoading(true);

    const activeCfg = getAgentConnectionConfig();
    setConnCfg(activeCfg);

    let botReply;

    if (activeCfg.mode !== "local-fallback") {
      try {
        const res = await agentRef.current.sendMessage(trimmed, actionHandlers);
        botReply = {
          text: res.text,
          source: `Gemini (${res.modelUsed}) • ${res.mode === "proxy" ? "Server Proxy" : "Direct SDK"}`,
          executedTools: res.executedTools || [],
        };
      } catch (err) {
        const fallback = generateAIResponse(trimmed);
        botReply = {
          text:
            `*(Gemini API error: ${err.message}. Showing verified local resume response instead.)*\n\n` +
            fallback.text,
          source: fallback.source,
          sectionHref: fallback.sectionHref,
          followUps: fallback.followUps,
        };
      }
    } else {
      const fallback = generateAIResponse(trimmed);
      botReply = {
        text: fallback.text,
        source: `${fallback.source} • Add Gemini Key in ⚙️ for full LLM reasoning`,
        sectionHref: fallback.sectionHref,
        followUps: fallback.followUps,
      };
    }

    msgIdRef.current += 1;
    const botMsg = {
      id: `a-${msgIdRef.current}`,
      role: "assistant",
      ...botReply,
    };

    setMessages((prev) => [...prev, botMsg]);
    setIsLoading(false);

    if (voiceOutput) {
      const cleanForSpeech = botReply.text
        .replace(/\*\*|`/g, "")
        .replace(/[•]/g, "")
        .slice(0, 750);
      setIsSpeakingReply(true);
      speakText(cleanForSpeech, {
        rate: 1.04,
        onEnd: () => setIsSpeakingReply(false),
      });
    }
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    askQuestion(input);
  };

  const toggleVoiceInput = () => {
    if (!speechRecSupported) return;

    if (isListening) {
      recognitionRef.current?.stop();
      setIsListening(false);
      return;
    }

    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    const rec = new SpeechRecognition();
    rec.lang = "en-IN";
    rec.interimResults = false;
    rec.maxAlternatives = 1;

    rec.onresult = (event) => {
      const transcript = event.results?.[0]?.[0]?.transcript;
      if (transcript) {
        askQuestion(transcript);
      }
      setIsListening(false);
    };

    rec.onerror = () => setIsListening(false);
    rec.onend = () => setIsListening(false);

    recognitionRef.current = rec;
    setIsListening(true);
    rec.start();
  };

  const clearChat = () => {
    stopSpeaking();
    setIsSpeakingReply(false);
    agentRef.current.resetSession();
    setMessages((prev) => [prev[0]]);
  };

  const isGeminiLive = connCfg.mode !== "local-fallback";

  return (
    <>
      {/* FLOATING LAUNCHER */}
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            type="button"
            className="ai-fab-launcher"
            initial={{ opacity: 0, scale: 0.85, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.85, y: 20 }}
            onClick={() => setIsOpen(true)}
            aria-label="Open Harsha Gemini Portfolio Agent"
          >
            <div className="ai-fab-avatar-wrap">
              <img src={profile} alt="Harsha AI Twin" className="ai-fab-avatar" />
              <span className="ai-fab-online-dot"></span>
            </div>
            <div className="ai-fab-text">
              <span className="ai-fab-title">
                <FiZap /> Ask Gemini Agent
              </span>
              <span className="ai-fab-sub">
                {isGeminiLive ? `${connCfg.model} Ready` : "Portfolio Copilot"}
              </span>
            </div>
          </motion.button>
        )}
      </AnimatePresence>

      {/* AI COPILOT DRAWER */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="ai-copilot-window glass-card"
            initial={{ opacity: 0, y: 30, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.94 }}
            transition={{ duration: 0.25 }}
          >
            {/* HEADER */}
            <div className="ai-copilot-header">
              <div className="ai-header-identity">
                <div className={`ai-avatar-ring ${isSpeakingReply ? "speaking" : ""}`}>
                  <img src={profile} alt="Harsha Gemini Agent" />
                </div>
                <div>
                  <h4>
                    Harsha Gemini Agent{" "}
                    <span className={`ai-badge-live ${isGeminiLive ? "live" : "fallback"}`}>
                      {isGeminiLive ? "Gemini Active" : "Setup Key"}
                    </span>
                  </h4>
                  <p>
                    {isLoading
                      ? "Agent reasoning & checking docs..."
                      : isSpeakingReply
                      ? "Speaking response..."
                      : "Full access to docs, GitHub & site tools"}
                  </p>
                </div>
              </div>

              <div className="ai-header-controls">
                <button
                  type="button"
                  className={`ai-ctrl-btn ${showSettings ? "active" : ""}`}
                  onClick={() => setShowSettings(!showSettings)}
                  title="Configure Gemini API Key / Proxy"
                >
                  <FiSettings />
                </button>
                <button
                  type="button"
                  className={`ai-ctrl-btn ${voiceOutput ? "active" : ""}`}
                  onClick={() => {
                    if (voiceOutput) {
                      stopSpeaking();
                      setIsSpeakingReply(false);
                    }
                    setVoiceOutput(!voiceOutput);
                  }}
                  title={voiceOutput ? "Mute spoken replies" : "Enable spoken replies"}
                >
                  {voiceOutput ? <FiVolume2 /> : <FiVolumeX />}
                </button>
                <button
                  type="button"
                  className="ai-ctrl-btn"
                  onClick={clearChat}
                  title="Reset conversation"
                >
                  <FiTrash2 />
                </button>
                <button
                  type="button"
                  className="ai-ctrl-btn close"
                  onClick={handleClose}
                  aria-label="Close AI Assistant"
                >
                  <FiX />
                </button>
              </div>
            </div>

            {/* OPTIONAL SETTINGS PANEL FOR API KEY / PROXY */}
            <AnimatePresence>
              {showSettings && (
                <motion.form
                  className="ai-settings-drawer"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  onSubmit={handleSaveSettings}
                >
                  <div className="ai-settings-title">
                    <FiKey /> Gemini Agent Connection
                  </div>
                  <p className="ai-settings-hint">
                    Reads <code>VITE_GEMINI_API_KEY</code> or <code>VITE_GEMINI_PROXY_URL</code> from{" "}
                    <code>.env</code> automatically, or store locally in this browser only:
                  </p>
                  <input
                    type="password"
                    className="ai-settings-input"
                    placeholder="Gemini API Key (stored in browser localStorage)"
                    value={draftKey}
                    onChange={(e) => setDraftKey(e.target.value)}
                  />
                  <input
                    type="url"
                    className="ai-settings-input"
                    placeholder="Optional Serverless Proxy URL (recommended for public sites)"
                    value={draftProxy}
                    onChange={(e) => setDraftProxy(e.target.value)}
                  />
                  <div className="ai-settings-row">
                    <select
                      className="ai-settings-select"
                      value={draftModel}
                      onChange={(e) => setDraftModel(e.target.value)}
                    >
                      <option value="gemini-2.5-flash">gemini-2.5-flash (Recommended)</option>
                      <option value="gemini-2.5-flash-lite">gemini-2.5-flash-lite (Fastest)</option>
                      <option value="gemini-3-flash-preview">gemini-3-flash-preview</option>
                    </select>
                    <button type="submit" className="ai-settings-save">
                      <FiCheck /> Save
                    </button>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>

            {/* MESSAGES AREA */}
            <div className="ai-copilot-messages">
              {messages.map((msg) => (
                <div key={msg.id} className={`ai-msg-row ${msg.role}`}>
                  {msg.role === "assistant" && (
                    <img src={profile} alt="Harsha" className="ai-msg-thumb" />
                  )}
                  <div className={`ai-msg-bubble ${msg.role}`}>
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

                    {msg.role === "assistant" && msg.source && (
                      <div className="ai-msg-footer">
                        <a
                          href={msg.sectionHref || "#home"}
                          className="ai-source-pill"
                          onClick={() => {
                            if (window.innerWidth < 640 && msg.sectionHref) handleClose();
                          }}
                        >
                          {msg.source} <FiArrowUpRight />
                        </a>
                      </div>
                    )}

                    {msg.role === "assistant" && msg.followUps && (
                      <div className="ai-followups">
                        {msg.followUps.map((q, idx) => (
                          <button
                            key={idx}
                            type="button"
                            className="ai-chip-btn"
                            onClick={() => askQuestion(q)}
                          >
                            {q}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ))}

              {isLoading && (
                <div className="ai-msg-row assistant">
                  <img src={profile} alt="Harsha" className="ai-msg-thumb" />
                  <div className="ai-msg-bubble assistant ai-thinking-bubble">
                    <span className="thinking-dots">
                      <span></span>
                      <span></span>
                      <span></span>
                    </span>
                    <span>Consulting full portfolio docs & tools...</span>
                  </div>
                </div>
              )}

              <div ref={scrollEndRef} />
            </div>

            {/* INPUT BAR */}
            <form className="ai-copilot-input-bar" onSubmit={handleFormSubmit}>
              {speechRecSupported && (
                <button
                  type="button"
                  className={`ai-mic-btn ${isListening ? "listening" : ""}`}
                  onClick={toggleVoiceInput}
                  title={isListening ? "Stop listening" : "Ask by voice"}
                >
                  {isListening ? <FiMicOff /> : <FiMic />}
                </button>
              )}

              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={
                  isListening
                    ? "Listening... speak your question"
                    : "Ask anything or say 'Open Voice-of-Store architecture'..."
                }
                className="ai-text-input"
              />

              <button type="submit" className="ai-send-btn" disabled={!input.trim() || isLoading}>
                <FiSend />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
