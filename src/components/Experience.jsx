import { motion } from "framer-motion";
import { experienceData } from "../data/experience";
import { FiBriefcase, FiCalendar, FiMapPin, FiCheck, FiAward } from "react-icons/fi";

export default function Experience() {
  return (
    <section id="experience" className="experience-section">
      <div className="section-header center">
        <span className="section-subtitle">
          <FiBriefcase /> Industry Experience
        </span>
        <h2 className="section-title">Professional Experience</h2>
        <p className="section-description">
          Hands-on industry internships across startup software engineering, full-stack web development, and data analytics.
        </p>
      </div>

      <div className="experience-timeline">
        {experienceData.map((exp, idx) => (
          <motion.div
            key={exp.id}
            className={`glass-card experience-card ${exp.current ? "current-role-card" : ""}`}
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: idx * 0.08 }}
          >
            <div className="exp-card-header">
              <div className="exp-role-area">
                <div className="exp-pill-row">
                  <span className="exp-category-pill">{exp.badge}</span>
                  {exp.current && (
                    <span className="exp-live-pill">
                      <span className="pulse-dot"></span> Current Role
                    </span>
                  )}
                </div>
                <h3>{exp.role}</h3>
                <h4 className="exp-company">{exp.company}</h4>
              </div>

              <div className="exp-meta-info">
                <span>
                  <FiCalendar /> {exp.duration}
                </span>
                <span>
                  <FiMapPin /> {exp.location}
                </span>
              </div>
            </div>

            <div className="exp-body">
              <ul className="exp-responsibilities">
                {exp.responsibilities.map((resp, i) => (
                  <li key={i}>
                    <FiCheck className="bullet-icon" /> <span>{resp}</span>
                  </li>
                ))}
              </ul>

              {exp.impact && (
                <div className="exp-achievement-box">
                  <FiAward className="award-icon" /> <strong>Focus & Impact:</strong> {exp.impact}
                </div>
              )}

              <div className="exp-tech-tags">
                {exp.technologies.map((tech, i) => (
                  <span className="tech-badge" key={i}>
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
