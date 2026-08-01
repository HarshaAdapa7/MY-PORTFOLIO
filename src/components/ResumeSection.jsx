import { motion } from "framer-motion";
import { FiDownload, FiFileText, FiCalendar, FiCheckCircle, FiExternalLink, FiEye } from "react-icons/fi";

export default function ResumeSection() {
  return (
    <section id="resume" className="resume-section">
      <div className="section-header center">
        <span className="section-subtitle"><FiFileText /> Curated Profile</span>
        <h2 className="section-title">Resume & Profile Summary</h2>
        <p className="section-description">
          Download my updated technical resume tailored for AI Engineering, LLM System Architecture, 
          and Full Stack Web Development positions.
        </p>
      </div>

      <div className="resume-container">
        <motion.div
          className="glass-card resume-card"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          {/* LEFT DOCUMENT MOCKUP */}
          <div className="resume-preview-wrapper">
            <div className="resume-paper-mockup">
              <div className="resume-mock-header">
                <h3>Harsha Adapa</h3>
                <p>AI / LLM Engineer & Full Stack Developer</p>
                <span>Visakhapatnam, India • harshaadapa23@gmail.com</span>
              </div>
              <div className="resume-mock-divider"></div>
              <div className="resume-mock-section">
                <h4>TECHNICAL SUMMARY</h4>
                <p>B.Tech CS student building RAG pipelines, FastAPI services, and ML models...</p>
              </div>
              <div className="resume-mock-section">
                <h4>PROJECT HIGHLIGHTS</h4>
                <p>• Fake News Detector (SVM + NLP TF-IDF vectorization)</p>
                <p>• AI Traffic Manager (OpenCV vehicle queue matrix simulation)</p>
                <p>• Arogya Mitra AI (Azure Speech AI Healthcare Triage Assistant)</p>
              </div>
              <div className="resume-mock-overlay">
                <span className="preview-badge"><FiEye /> Document Preview</span>
              </div>
            </div>
          </div>

          {/* RIGHT ACTION DETAILS */}
          <div className="resume-info-wrapper">
            <div className="resume-meta-badge">
              <span className="version-tag">Version 2.4 - AI/LLM Focus</span>
              <span className="update-tag"><FiCalendar /> Last Updated: August 2026</span>
            </div>

            <h3>Adapa Harsha - Technical Resume</h3>
            <p>
              Includes detailed project metrics, system architecture decisions, hackathon awards, 
              and verified course credentials across Python, Machine Learning, React, and FastAPI.
            </p>

            <ul className="resume-highlights">
              <li><FiCheckCircle className="check-icon" /> Optimized for ATS & Tech Recruiter Parsing</li>
              <li><FiCheckCircle className="check-icon" /> Includes Verified GitHub & Live Project Links</li>
              <li><FiCheckCircle className="check-icon" /> Focused on Machine Learning, RAG, & Full Stack API Engineering</li>
            </ul>

            <div className="resume-action-buttons">
              <a
                className="btn btn-primary glow-btn"
                href="https://raw.githubusercontent.com/HarshaAdapa7/MY-PORTFOLIO/main/public/resume.pdf"
                download="Harsha_Adapa_AI_Engineer_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
              >
                <FiDownload /> Download PDF Resume
              </a>

              <a
                className="btn btn-secondary glass-btn"
                href="https://github.com/HarshaAdapa7"
                target="_blank"
                rel="noopener noreferrer"
              >
                <FiExternalLink /> View GitHub Profile
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
