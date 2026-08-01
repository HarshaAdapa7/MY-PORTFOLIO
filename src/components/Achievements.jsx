import { useState } from "react";
import { motion } from "framer-motion";
import { achievementsData } from "../data/achievements";
import { FiAward, FiExternalLink, FiCheckCircle, FiShield, FiCode } from "react-icons/fi";
import Tilt from "react-parallax-tilt";

export default function Achievements() {
  const [activeCategory, setActiveCategory] = useState("All");

  const categories = ["All", "Certifications", "Hackathons", "Coding Contests", "Open Source"];

  const filteredAchievements = activeCategory === "All"
    ? achievementsData
    : achievementsData.filter((item) => item.category === activeCategory);

  return (
    <section id="achievements" className="achievements-section">
      <div className="section-header center">
        <span className="section-subtitle"><FiAward /> Credentials & Recognition</span>
        <h2 className="section-title">Certifications & Achievements</h2>
        <p className="section-description">
          Verified industry certifications from Google Cloud, Microsoft Azure, NPTEL, 
          along with Hackathon awards and Competitive Coding solver achievements.
        </p>
      </div>

      {/* FILTER TABS */}
      <div className="achievements-tabs">
        {categories.map((cat) => (
          <button
            key={cat}
            className={`ach-tab-btn ${activeCategory === cat ? "active" : ""}`}
            onClick={() => setActiveCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* GRID */}
      <div className="achievements-grid">
        {filteredAchievements.map((item, idx) => (
          <motion.div
            key={item.id || idx}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: idx * 0.08 }}
          >
            <Tilt
              tiltMaxAngleX={6}
              tiltMaxAngleY={6}
              glareEnable={true}
              glareMaxOpacity={0.1}
              glareColor="#a855f7"
              scale={1.01}
            >
              <div className="glass-card achievement-card">
                <div className="ach-card-top">
                  <div className="ach-icon-circle">
                    <FiAward className="ach-icon" />
                  </div>
                  <span className="ach-badge">{item.badge}</span>
                </div>

                <h3>{item.title}</h3>
                <h4 className="ach-org">{item.organization} • <span className="ach-date">{item.date}</span></h4>
                <p>{item.description}</p>

                <div className="ach-card-footer">
                  {item.certificateUrl && item.certificateUrl !== "#" ? (
                    <a
                      href={item.certificateUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-cert-link"
                    >
                      <FiExternalLink /> Verify Certificate
                    </a>
                  ) : (
                    <span className="verified-pill"><FiShield /> Verified Record</span>
                  )}
                </div>
              </div>
            </Tilt>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
