import { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Typewriter } from "react-simple-typewriter";
import {
  FiMail,
  FiGithub,
  FiLinkedin,
  FiArrowDownRight,
  FiCpu,
  FiMessageSquare,
  FiFileText,
  FiMapPin,
  FiVolume2,
  FiSquare,
  FiPlay,
  FiMic,
} from "react-icons/fi";
import Tilt from "react-parallax-tilt";
import profile from "../assets/profile.jpg";
import { profileData } from "../data/profile";
import { speakText, stopSpeaking } from "../utils/speechEngine";

export default function Hero({ onOpenAI, onStartVoiceAI }) {
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [introMode, setIntroMode] = useState("quick"); // "quick" | "technical"
  const [sentenceIndex, setSentenceIndex] = useState(0);
  const speakingSessionRef = useRef(0);

  const activeIntro = profileData.voiceIntros[introMode];
  const currentCaption = isSpeaking ? activeIntro.sentences[sentenceIndex] : null;

  const handleStopIntro = useCallback(() => {
    speakingSessionRef.current += 1;
    stopSpeaking();
    setIsSpeaking(false);
    setSentenceIndex(0);
  }, []);

  const playSentenceAt = useCallback((idx, modeKey, sessionId) => {
    if (speakingSessionRef.current !== sessionId) return;
    const sentences = profileData.voiceIntros[modeKey].sentences;
    if (idx >= sentences.length) {
      setIsSpeaking(false);
      setSentenceIndex(0);
      return;
    }

    setSentenceIndex(idx);
    speakText(sentences[idx], {
      rate: 1.02,
      pitch: 1.0,
      onStart: () => {
        if (speakingSessionRef.current === sessionId) {
          setIsSpeaking(true);
        }
      },
      onEnd: () => {
        if (speakingSessionRef.current === sessionId) {
          playSentenceAt(idx + 1, modeKey, sessionId);
        }
      },
    });
  }, []);

  const handleStartIntro = useCallback(
    (modeKey = "quick") => {
      if (isSpeaking && modeKey === introMode) {
        handleStopIntro();
        return;
      }
      const newSession = speakingSessionRef.current + 1;
      speakingSessionRef.current = newSession;
      setIntroMode(modeKey);
      setIsSpeaking(true);
      playSentenceAt(0, modeKey, newSession);
    },
    [handleStopIntro, introMode, isSpeaking, playSentenceAt]
  );

  useEffect(() => {
    return () => {
      speakingSessionRef.current += 1;
      stopSpeaking();
    };
  }, []);

  return (
    <section id="home" className="hero-section">
      <div className="hero-container">
        {/* LEFT HERO TEXT CONTENT */}
        <motion.div
          className="hero-text-content"
          initial={{ opacity: 0, x: -36 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <div className="hero-top-pills">
            <motion.div
              className="hero-badge-pill"
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.15 }}
            >
              <span className="pulse-dot"></span>
              <span className="badge-text">
                <FiCpu className="badge-icon" /> {profileData.headline}
              </span>
            </motion.div>

            <motion.div
              className="hero-location-pill"
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.25 }}
            >
              <FiMapPin /> Rajahmundry, AP
            </motion.div>
          </div>

          <motion.h1
            className="hero-heading"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.25 }}
          >
            <span className="hero-greeting-line">Hi, I’m</span>{" "}
            <span className="gradient-text">{profileData.fullName}</span>
            <br />
            <span className="typewriter-wrapper">
              <Typewriter
                words={[
                  "AI & Agentic Systems Engineer",
                  "Software Developer",
                  "LLM, RAG & LangGraph Builder",
                  "Full-Stack & Distributed Systems",
                ]}
                loop={true}
                cursor
                cursorStyle="|"
                typeSpeed={50}
                deleteSpeed={32}
                delaySpeed={1800}
              />
            </span>
          </motion.h1>

          <motion.p
            className="hero-description"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.35 }}
          >
            Data Science undergraduate at <strong>ANITS (9.36 CGPA)</strong> and Software Developer Intern at{" "}
            <strong>Gnan Tech Hub</strong>. Designing scalable AI-powered systems with{" "}
            <strong>LLMs, RAG, Multi-Agent Orchestration</strong>, and modern backend architecture.
          </motion.p>

          {/* QUICK METRICS BENTO STRIP */}
          <motion.div
            className="hero-metrics-grid"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.45 }}
          >
            {profileData.metrics.map((m, idx) => (
              <div className="metric-bento-pill glass-card" key={idx}>
                <span className="metric-val">{m.value}</span>
                <span className="metric-lbl">{m.label}</span>
              </div>
            ))}
          </motion.div>

          {/* HERO BUTTON GROUP */}
          <motion.div
            className="hero-btn-group"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.55 }}
          >
            <a className="btn btn-primary glow-btn" href="#projects">
              Explore Projects <FiArrowDownRight />
            </a>

            <button
              type="button"
              className="btn btn-ai-trigger"
              onClick={() => (onStartVoiceAI ? onStartVoiceAI() : onOpenAI?.())}
            >
              <FiMic /> Talk to Harsha AI
            </button>

            <a className="btn btn-secondary glass-btn" href="#resume">
              <FiFileText /> Resume
            </a>

            <div className="hero-social-icons">
              <a
                className="social-icon-btn"
                href={profileData.github}
                target="_blank"
                rel="noopener noreferrer"
                title="GitHub Profile"
              >
                <FiGithub />
              </a>

              <a
                className="social-icon-btn"
                href={profileData.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                title="LinkedIn Profile"
              >
                <FiLinkedin />
              </a>

              <a
                className="social-icon-btn"
                href={`https://wa.me/${profileData.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                title="WhatsApp Direct Chat"
              >
                <FiMessageSquare />
              </a>

              <a
                className="social-icon-btn"
                href={`mailto:${profileData.email}`}
                title="Email Harsha"
              >
                <FiMail />
              </a>
            </div>
          </motion.div>
        </motion.div>

        {/* RIGHT HERO INTERACTIVE SPEAKING PROFILE AVATAR */}
        <motion.div
          className="hero-avatar-wrapper"
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.75, delay: 0.25, type: "spring", bounce: 0.2 }}
        >
          <div className={`avatar-3d-aura ${isSpeaking ? "speaking-aura" : ""}`}></div>

          <Tilt
            perspective={1100}
            tiltMaxAngleX={7}
            tiltMaxAngleY={7}
            glareEnable={true}
            glareMaxOpacity={0.06}
            glareColor="#38bdf8"
            scale={1.01}
            transitionSpeed={1000}
            style={{ width: "100%", display: "flex", justifyContent: "center" }}
          >
            <div className={`avatar-card glass-card ${isSpeaking ? "avatar-speaking-active" : ""}`}>
              <div className="avatar-image-frame">
                <img
                  src={profile}
                  alt={profileData.fullName}
                  className={`hero-avatar-img ${isSpeaking ? "img-speaking-pulse" : ""}`}
                />

                {/* Top Live Voice Indicator */}
                <AnimatePresence>
                  {isSpeaking && (
                    <motion.div
                      className="avatar-speaking-indicator"
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                    >
                      <span className="voice-bars">
                        <span></span>
                        <span></span>
                        <span></span>
                        <span></span>
                      </span>
                      <span>Speaking Intro...</span>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Live Synchronized Caption Overlay at Bottom */}
                <AnimatePresence mode="wait">
                  {currentCaption && (
                    <motion.div
                      key={sentenceIndex}
                      className="avatar-caption-overlay"
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.25 }}
                    >
                      <p>{currentCaption}</p>
                      <div className="caption-progress-dots">
                        {activeIntro.sentences.map((_, idx) => (
                          <span
                            key={idx}
                            className={`cap-dot ${idx === sentenceIndex ? "active" : ""}`}
                          />
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Interactive Voice Controls Dock */}
              <div className="avatar-voice-dock">
                <div className="voice-mode-pills">
                  <button
                    type="button"
                    className={`voice-mode-pill ${introMode === "quick" ? "active" : ""}`}
                    onClick={() => {
                      if (isSpeaking) handleStartIntro("quick");
                      else setIntroMode("quick");
                    }}
                  >
                    30s Intro
                  </button>
                  <button
                    type="button"
                    className={`voice-mode-pill ${introMode === "technical" ? "active" : ""}`}
                    onClick={() => {
                      if (isSpeaking) handleStartIntro("technical");
                      else setIntroMode("technical");
                    }}
                  >
                    Tech Pitch
                  </button>
                </div>

                <div className="voice-action-row">
                  <button
                    type="button"
                    className={`voice-speak-btn ${isSpeaking ? "stop" : "play"}`}
                    onClick={() =>
                      isSpeaking ? handleStopIntro() : handleStartIntro(introMode)
                    }
                  >
                    {isSpeaking ? (
                      <>
                        <FiSquare /> Stop Intro
                      </>
                    ) : (
                      <>
                        <FiPlay /> <FiVolume2 /> Hear Self-Intro
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    className="voice-ask-btn"
                    onClick={() => (onStartVoiceAI ? onStartVoiceAI() : onOpenAI?.())}
                    title="Start live voice conversation with Harsha AI"
                  >
                    <FiMic /> Live Voice AI
                  </button>
                </div>
              </div>
            </div>
          </Tilt>
        </motion.div>
      </div>
    </section>
  );
}
