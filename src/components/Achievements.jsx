import { useState } from "react";
import { motion } from "framer-motion";
import { achievementsData, featuredAchievement } from "../data/achievements";
import { FiAward, FiExternalLink, FiShield, FiCode, FiUsers, FiTrendingUp, FiCheckCircle } from "react-icons/fi";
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
        <h2 className="section-title">Achievements & Hackathons</h2>
        <p className="section-description">
          Verified industry credentials from Google Cloud, Microsoft Azure, and NPTEL, alongside 
          hackathon finalist recognition and algorithmic problem-solving milestones.
        </p>
      </div>

      {/* FEATURED ACHIEVEMENT SPOTLIGHT CARD */}
      <motion.div
        className="featured-achievement-wrapper"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <Tilt
          tiltMaxAngleX={4}
          tiltMaxAngleY={4}
          glareEnable={true}
          glareMaxOpacity={0.08}
          glareColor="#a855f7"
          scale={1.01}
        >
          <div className="glass-card featured-achievement-card">
            <div className="featured-ach-header">
              <div className="featured-badge-pill">
                <span>{featuredAchievement.badge}</span>
              </div>
              <span className="featured-ach-date">{featuredAchievement.date}</span>
            </div>

            <div className="featured-ach-body">
              <div className="featured-ach-main">
                <h3>{featuredAchievement.title}</h3>
                <h4 className="featured-ach-org">{featuredAchievement.organization}</h4>
                <p className="featured-ach-desc">{featuredAchievement.description}</p>

                <div className="featured-ach-meta-grid">
                  <div className="meta-box">
                    <span className="meta-lbl"><FiCode /> Project:</span>
                    <span className="meta-val">{featuredAchievement.project}</span>
                  </div>
                  <div className="meta-box">
                    <span className="meta-lbl"><FiUsers /> Role:</span>
                    <span className="meta-val">{featuredAchievement.team}</span>
                  </div>
                  <div className="meta-box full-width">
                    <span className="meta-lbl"><FiTrendingUp /> Impact:</span>
                    <span className="meta-val">{featuredAchievement.impact}</span>
                  </div>
                </div>
              </div>

              <div className="featured-ach-tags">
                {featuredAchievement.tags.map((tag, idx) => (
                  <span className="tag" key={idx}>{tag}</span>
                ))}
              </div>
            </div>
          </div>
        </Tilt>
      </motion.div>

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
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: idx * 0.06 }}
          >
            <Tilt
              tiltMaxAngleX={6}
              tiltMaxAngleY={6}
              glareEnable={true}
              glareMaxOpacity={0.08}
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
                      <FiExternalLink /> Verify Link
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
