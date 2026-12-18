import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FiPrinter,
  FiFileText,
  FiCheckCircle,
  FiExternalLink,
  FiEye,
  FiX,
  FiZap,
} from "react-icons/fi";
import { profileData } from "../data/profile";
import { skillsCategories } from "../data/skills";
import { experienceData } from "../data/experience";
import { projectsData } from "../data/projects";
import { educationTimeline } from "../data/education";
import { hackathonWins, certificationsData } from "../data/achievements";

export default function ResumeSection({ externalOpenATS, onCloseExternalATS }) {
  const [showFullATS, setShowFullATS] = useState(false);

  useEffect(() => {
    if (externalOpenATS) {
      setShowFullATS(true);
    }
  }, [externalOpenATS]);

  const closeATS = () => {
    setShowFullATS(false);
    onCloseExternalATS?.();
  };

  const handlePrintResume = () => {
    setShowFullATS(true);
    setTimeout(() => {
      window.print();
    }, 350);
  };

  return (
    <section id="resume" className="resume-section">
      <div className="section-header center">
        <span className="section-subtitle">
          <FiFileText /> Official Curriculum Vitae
        </span>
        <h2 className="section-title">Resume & ATS Summary</h2>
        <p className="section-description">
          Aligned with my latest 2026 resume covering AI Engineering, Agentic Systems, Internships, System Design, and 4× Hackathon Wins.
        </p>
      </div>

      <div className="resume-container">
        <motion.div
          className="glass-card resume-card"
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          {/* LEFT DOCUMENT MOCKUP */}
          <div className="resume-preview-wrapper" onClick={() => setShowFullATS(true)}>
            <div className="resume-paper-mockup">
              <div className="resume-mock-header">
                <h3>{profileData.fullName}</h3>
                <p>{profileData.headline}</p>
                <span>
                  {profileData.location} • {profileData.email}
                </span>
              </div>
              <div className="resume-mock-divider"></div>
              <div className="resume-mock-section">
                <h4>EXPERIENCE</h4>
                <p>• Gnan Tech Hub — Software Developer Intern (Aug 2026 – Present)</p>
                <p>• GenZ EducateWing — Full Stack Dev Intern (Feb – Apr 2026)</p>
                <p>• iStudio — Data Analytics Intern (Dec 2025 – Jan 2026)</p>
              </div>
              <div className="resume-mock-section">
                <h4>AGENTIC AI & SYSTEM PROJECTS</h4>
                <p>• Room of Non-Living Things (Autonomous Multi-Agent Environment)</p>
                <p>• Voice-of-Store Engine (Agentic Retail Intelligence Platform)</p>
                <p>• AI Academic Operations Platform & Smart Traffic AI</p>
              </div>
              <div className="resume-mock-overlay">
                <span className="preview-badge">
                  <FiEye /> Inspect Full ATS Resume
                </span>
              </div>
            </div>
          </div>

          {/* RIGHT ACTION DETAILS */}
          <div className="resume-info-wrapper">
            <div className="resume-meta-badge">
              <span className="version-tag">
                <FiZap /> Updated 2026 Resume
              </span>
              <span className="update-tag">9.36 CGPA • 550+ DSA • 3 Internships</span>
            </div>

            <h3>{profileData.fullName}</h3>
            <p>
              Single-click access to view the complete structured ATS resume or save/print directly as a clean PDF document.
            </p>

            <ul className="resume-highlights">
              <li>
                <FiCheckCircle className="check-icon" /> 3 Internships: Gnan Tech Hub, GenZ EducateWing, iStudio
              </li>
              <li>
                <FiCheckCircle className="check-icon" /> Agentic AI, RAG, LangGraph, FastAPI, Kafka, Redis & HLD/LLD
              </li>
              <li>
                <FiCheckCircle className="check-icon" /> 4× Winner & 9 Verified Certifications (AWS, Microsoft, IIT NPTEL)
              </li>
            </ul>

            <div className="resume-action-buttons">
              <button type="button" className="btn btn-primary glow-btn" onClick={() => setShowFullATS(true)}>
                <FiEye /> View Full ATS Resume
              </button>

              <button type="button" className="btn btn-secondary glass-btn" onClick={handlePrintResume}>
                <FiPrinter /> Save / Print PDF
              </button>

              <a
                className="btn btn-secondary glass-btn"
                href={profileData.github}
                target="_blank"
                rel="noopener noreferrer"
              >
                <FiExternalLink /> GitHub
              </a>
            </div>
          </div>
        </motion.div>
      </div>

      {/* FULL ATS RESUME VIEWER & PRINT MODAL */}
      <AnimatePresence>
        {showFullATS && (
          <div className="modal-overlay ats-modal-overlay" onClick={closeATS}>
            <motion.div
              className="ats-resume-modal"
              initial={{ opacity: 0, y: 20, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.96 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="ats-modal-toolbar no-print">
                <span>ATS Resume Preview — Ready for PDF Export</span>
                <div className="ats-toolbar-actions">
                  <button type="button" className="btn btn-primary" onClick={() => window.print()}>
                    <FiPrinter /> Print / Save as PDF
                  </button>
                  <button
                    type="button"
                    className="modal-close-btn"
                    onClick={closeATS}
                    aria-label="Close Resume Preview"
                  >
                    <FiX />
                  </button>
                </div>
              </div>

              <div className="ats-sheet printable-resume">
                <header className="ats-header">
                  <h1>{profileData.fullName.toUpperCase()}</h1>
                  <p className="ats-headline">{profileData.headline}</p>
                  <p className="ats-contact">
                    {profileData.location} • {profileData.phone} • {profileData.email} • LinkedIn • GitHub (@{profileData.githubUsername})
                  </p>
                </header>

                <div className="ats-section">
                  <h2>PROFESSIONAL SUMMARY</h2>
                  <p>{profileData.summary}</p>
                </div>

                <div className="ats-section">
                  <h2>TECHNICAL SKILLS</h2>
                  {skillsCategories.map((cat) => (
                    <p key={cat.id} className="ats-skill-line">
                      <strong>{cat.title}:</strong> {cat.skills.join(", ")}
                    </p>
                  ))}
                </div>

                <div className="ats-section">
                  <h2>PROFESSIONAL EXPERIENCE</h2>
                  {experienceData.map((exp) => (
                    <div key={exp.id} className="ats-entry">
                      <div className="ats-entry-head">
                        <strong>
                          {exp.company} — {exp.role}
                        </strong>
                        <span>{exp.duration}</span>
                      </div>
                      <ul>
                        {exp.responsibilities.map((r, i) => (
                          <li key={i}>{r}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>

                <div className="ats-section">
                  <h2>PROJECTS</h2>
                  {projectsData.slice(0, 4).map((proj) => (
                    <div key={proj.id} className="ats-entry">
                      <div className="ats-entry-head">
                        <strong>{proj.title}</strong>
                        <span>{proj.badge}</span>
                      </div>
                      <ul>
                        <li>{proj.solution}</li>
                        {proj.features.slice(0, 2).map((f, i) => (
                          <li key={i}>{f}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>

                <div className="ats-section">
                  <h2>EDUCATION</h2>
                  {educationTimeline.map((ed) => (
                    <div key={ed.id} className="ats-entry-head">
                      <span>
                        <strong>{ed.institution}</strong> — {ed.degree}
                      </span>
                      <span>
                        {ed.duration} ({ed.scoreLabel}: {ed.scoreValue})
                      </span>
                    </div>
                  ))}
                </div>

                <div className="ats-section">
                  <h2>ACHIEVEMENTS & CERTIFICATIONS</h2>
                  <ul>
                    {hackathonWins.map((w) => (
                      <li key={w.id}>{w.title}</li>
                    ))}
                    <li>
                      <strong>Certifications:</strong> {certificationsData.map((c) => c.title).join(" | ")}
                    </li>
                  </ul>
                </div>

                <div className="ats-section">
                  <h2>ADDITIONAL INFORMATION</h2>
                  <p>
                    <strong>Languages:</strong> {profileData.languages.join(", ")} &nbsp;|&nbsp;{" "}
                    <strong>Interests:</strong> {profileData.interests.join(", ")}
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
