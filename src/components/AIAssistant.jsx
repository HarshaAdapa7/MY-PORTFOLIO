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
} from "react-icons/fi";
import profile from "../assets/profile.jpg";
import { generateAIResponse } from "../utils/aiResponder";
import { speakText, stopSpeaking } from "../utils/speechEngine";

const STARTER_PROMPTS = [
  "Why should we hire Harsha?",
  "Tell me about his internships",
  "Explain his Agentic AI projects",
  "What are his hackathon wins & DSA stats?",
  "What is his backend & system design stack?",
  "How can I contact him?",
];

function renderFormattedText(text) {
  return text.split("\n").map((line, lineIdx) => {
    const parts = line.split(/(\*\*[^*]+\*\*)/g);
    return (
      <p key={lineIdx} className="ai-msg-line">
        {parts.map((part, pIdx) => {
          if (part.startsWith("**") && part.endsWith("**")) {
            return <strong key={pIdx}>{part.slice(2, -2)}</strong>;
          }
          return <span key={pIdx}>{part}</span>;
        })}
      </p>
    );
  });
}

export default function AIAssistant({ isOpen, setIsOpen }) {
  const [messages, setMessages] = useState([
    {
      id: "welcome",
      role: "assistant",
      text:
        "Hi! I'm **Harsha's AI Portfolio Copilot**. Ask me anything about his **3 internships**, **Agentic AI & Multi-Agent projects**, **technical stack**, **4× hackathon wins**, **550+ DSA stats**, or **hiring availability**.",
      source: "Grounded Resume Assistant",
      sectionHref: "#about",
      followUps: STARTER_PROMPTS.slice(0, 4),
    },
  ]);
  const [input, setInput] = useState("");
  const [voiceOutput, setVoiceOutput] = useState(true);
  const [isSpeakingReply, setIsSpeakingReply] = useState(false);
  const [isListening, setIsListening] = useState(false);

  const scrollEndRef = useRef(null);
  const recognitionRef = useRef(null);
  const msgIdRef = useRef(1);

  const speechRecSupported =
    typeof window !== "undefined" &&
    ("SpeechRecognition" in window || "webkitSpeechRecognition" in window);

  useEffect(() => {
    scrollEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isOpen]);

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

  const askQuestion = (questionText) => {
    const trimmed = questionText.trim();
    if (!trimmed) return;

    msgIdRef.current += 1;
    const userMsg = {
      id: `u-${msgIdRef.current}`,
      role: "user",
      text: trimmed,
    };

    const reply = generateAIResponse(trimmed);
    msgIdRef.current += 1;
    const botMsg = {
      id: `a-${msgIdRef.current}`,
      role: "assistant",
      text: reply.text,
      source: reply.source,
      sectionHref: reply.sectionHref,
      followUps: reply.followUps,
    };

    setMessages((prev) => [...prev, userMsg, botMsg]);
    setInput("");

    if (voiceOutput) {
      const cleanForSpeech = reply.text.replace(/\*\*/g, "").replace(/[•]/g, "");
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
    setMessages((prev) => [prev[0]]);
  };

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
            aria-label="Open Harsha AI Portfolio Assistant"
          >
            <div className="ai-fab-avatar-wrap">
              <img src={profile} alt="Harsha AI Twin" className="ai-fab-avatar" />
              <span className="ai-fab-online-dot"></span>
            </div>
            <div className="ai-fab-text">
              <span className="ai-fab-title">
                <FiZap /> Ask Harsha AI
              </span>
              <span className="ai-fab-sub">Recruiter & Client Q&A</span>
            </div>
          </motion.button>
        )}
      </AnimatePresence>

      {/* AI COPILOT DRAWER / MODAL */}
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
                  <img src={profile} alt="Harsha AI Copilot" />
                </div>
                <div>
                  <h4>
                    Harsha AI Twin <span className="ai-badge-live">Resume Grounded</span>
                  </h4>
                  <p>
                    {isSpeakingReply
                      ? "Speaking response..."
                      : "Ask about projects, internships, stack & hiring"}
                  </p>
                </div>
              </div>

              <div className="ai-header-controls">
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

            {/* MESSAGES AREA */}
            <div className="ai-copilot-messages">
              {messages.map((msg) => (
                <div key={msg.id} className={`ai-msg-row ${msg.role}`}>
                  {msg.role === "assistant" && (
                    <img src={profile} alt="Harsha" className="ai-msg-thumb" />
                  )}
                  <div className={`ai-msg-bubble ${msg.role}`}>
                    {renderFormattedText(msg.text)}

                    {msg.role === "assistant" && msg.source && (
                      <div className="ai-msg-footer">
                        <a
                          href={msg.sectionHref || "#home"}
                          className="ai-source-pill"
                          onClick={() => {
                            if (window.innerWidth < 640) handleClose();
                          }}
                        >
                          Source: {msg.source} <FiArrowUpRight />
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
                    : "Ask about internships, Agentic AI, DSA, or hiring..."
                }
                className="ai-text-input"
              />

              <button type="submit" className="ai-send-btn" disabled={!input.trim()}>
                <FiSend />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
