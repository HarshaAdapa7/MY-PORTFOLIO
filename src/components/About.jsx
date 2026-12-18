import { motion } from "framer-motion";
import { FiUser, FiCpu, FiServer, FiCode, FiGlobe, FiCompass, FiCheckCircle } from "react-icons/fi";
import { profileData } from "../data/profile";

export default function About() {
  return (
    <section id="about" className="about-section">
      <div className="section-header center">
        <span className="section-subtitle">
          <FiUser /> Executive Profile
        </span>
        <h2 className="section-title">About & Engineering Focus</h2>
        <p className="section-description">
          Connecting AI capabilities, agent orchestration, and distributed software architecture with practical real-world problems.
        </p>
      </div>

      <div className="about-bento-grid">
        {/* MAIN PROFESSIONAL SUMMARY CARD */}
        <motion.div
          className="glass-card bento-summary-card"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div className="bento-label">Professional Summary</div>
          <p className="about-lead">{profileData.summary}</p>

          <div className="about-highlights-row">
            <div className="highlight-item">
              <FiCheckCircle className="highlight-icon" />
              <span>B.Tech CSE (Data Science) • 9.36 CGPA</span>
            </div>
            <div className="highlight-item">
              <FiCheckCircle className="highlight-icon" />
              <span>Software Developer Intern @ Gnan Tech Hub</span>
            </div>
            <div className="highlight-item">
              <FiCheckCircle className="highlight-icon" />
              <span>4× Hackathon & Coding Winner</span>
            </div>
          </div>
        </motion.div>

        {/* THREE PILLARS */}
        <motion.div
          className="glass-card bento-pillar-card"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.08 }}
        >
          <div className="pillar-icon">
            <FiCpu />
          </div>
          <h4>Agentic AI & LLMs</h4>
          <p>
            Designing RAG pipelines, LangChain/LangGraph workflows, tool calling, embeddings, vector databases, and autonomous multi-agent systems.
          </p>
        </motion.div>

        <motion.div
          className="glass-card bento-pillar-card"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.14 }}
        >
          <div className="pillar-icon">
            <FiServer />
          </div>
          <h4>Backend & System Design</h4>
          <p>
            Building REST APIs with FastAPI, Django, Flask, and Node.js backed by PostgreSQL, MySQL, MongoDB, Redis, Apache Kafka, and HLD/LLD principles.
          </p>
        </motion.div>

        <motion.div
          className="glass-card bento-pillar-card"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <div className="pillar-icon">
            <FiCode />
          </div>
          <h4>DSA & Competitive Execution</h4>
          <p>
            Solved <strong>450+ problems on LeetCode</strong> and <strong>100+ on HackerRank</strong> across graphs, DP, trees, and algorithmic debugging.
          </p>
        </motion.div>

        {/* ADDITIONAL INFO BENTO STRIP: LANGUAGES & INTERESTS */}
        <motion.div
          className="glass-card bento-meta-card"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.25 }}
        >
          <div className="bento-meta-group">
            <span className="bento-meta-title">
              <FiGlobe /> Languages
            </span>
            <div className="bento-chip-row">
              {profileData.languages.map((lang) => (
                <span key={lang} className="meta-chip-pill">
                  {lang}
                </span>
              ))}
            </div>
          </div>

          <div className="bento-meta-group">
            <span className="bento-meta-title">
              <FiCompass /> Core Interests
            </span>
            <div className="bento-chip-row">
              {profileData.interests.map((interest) => (
                <span key={interest} className="meta-chip-pill accent">
                  {interest}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
