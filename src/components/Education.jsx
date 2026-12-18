import { motion } from "framer-motion";
import { educationTimeline } from "../data/education";
import { FiBookOpen, FiAward, FiCalendar, FiMapPin, FiCheckCircle } from "react-icons/fi";

export default function Education() {
  return (
    <section id="education" className="education-section">
      <div className="section-header center">
        <span className="section-subtitle">
          <FiBookOpen /> Academic Foundation
        </span>
        <h2 className="section-title">Education</h2>
        <p className="section-description">
          Consistent academic excellence from secondary schooling through Computer Science & Data Science undergraduate engineering at ANITS.
        </p>
      </div>

      <div className="education-timeline-grid">
        {educationTimeline.map((edu, idx) => (
          <motion.div
            key={edu.id}
            className={`glass-card education-card ${edu.current ? "edu-current-card" : ""}`}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: idx * 0.08 }}
          >
            <div className="edu-header">
              <div className="edu-icon-badge">
                <FiBookOpen />
              </div>
              <div className="edu-title-info">
                <div className="edu-badges-top">
                  <span className="edu-duration-pill">
                    <FiCalendar /> {edu.duration}
                  </span>
                  <span className="cgpa-pill">
                    <FiAward /> {edu.scoreLabel}: {edu.scoreValue}
                  </span>
                </div>
                <h3>{edu.institution}</h3>
                <h4 className="edu-institution">{edu.degree}</h4>
              </div>
            </div>

            <div className="edu-meta-row">
              <span>
                <FiMapPin /> {edu.location}
              </span>
            </div>

            <ul className="edu-highlights-list">
              {edu.highlights.map((item, hIdx) => (
                <li key={hIdx}>
                  <FiCheckCircle className="edu-check-icon" /> <span>{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
