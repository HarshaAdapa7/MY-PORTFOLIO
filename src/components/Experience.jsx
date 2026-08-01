import { useState } from "react";
import { motion } from "framer-motion";
import { experienceData } from "../data/experience";
import { FiBriefcase, FiCalendar, FiMapPin, FiCheck, FiAward } from "react-icons/fi";

export default function Experience() {
  const [activeTab, setActiveTab] = useState("All");

  const tabs = ["All", "Internship", "Research Projects", "Team Projects", "Freelancing"];

  const filteredExperience = activeTab === "All"
    ? experienceData
    : experienceData.filter((item) => item.category === activeTab);

  return (
    <section id="experience" className="experience-section">
      <div className="section-header center">
        <span className="section-subtitle"><FiBriefcase /> Track Record</span>
        <h2 className="section-title">Experience & Projects History</h2>
        <p className="section-description">
          Internships, Research Initiatives, Collaborative Team Deployments, and Independent Freelancing.
        </p>
      </div>

      {/* FILTER TABS */}
      <div className="experience-tabs">
        {tabs.map((tab) => (
          <button
            key={tab}
            className={`tab-btn ${activeTab === tab ? "active" : ""}`}
            onClick={() => setActiveTab(tab)}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* TIMELINE LIST */}
      <div className="experience-timeline">
        {filteredExperience.map((exp, idx) => (
          <motion.div
            key={exp.id || idx}
            className="glass-card experience-card"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
          >
            <div className="exp-card-header">
              <div className="exp-role-area">
                <span className="exp-category-pill">{exp.category}</span>
                <h3>{exp.role}</h3>
                <h4 className="exp-company">{exp.company}</h4>
              </div>
              <div className="exp-meta-info">
                <span><FiCalendar /> {exp.duration}</span>
                <span><FiMapPin /> {exp.location}</span>
              </div>
            </div>

            <div className="exp-body">
              <ul className="exp-responsibilities">
                {exp.responsibilities.map((resp, i) => (
                  <li key={i}>
                    <FiCheck className="bullet-icon" /> {resp}
                  </li>
                ))}
              </ul>

              {exp.achievements && (
                <div className="exp-achievement-box">
                  <FiAward className="award-icon" /> <strong>Key Impact:</strong> {exp.achievements}
                </div>
              )}

              <div className="exp-tech-tags">
                {exp.technologies.map((tech, i) => (
                  <span className="tech-badge" key={i}>{tech}</span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
