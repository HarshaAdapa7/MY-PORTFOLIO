import { useState } from "react";
import { motion } from "framer-motion";
import { skillsData } from "../data/skills";
import { FiCode, FiLayout, FiServer, FiCpu, FiCloud, FiCompass, FiZap } from "react-icons/fi";
import Tilt from "react-parallax-tilt";

const categoryMeta = [
  { id: "programming", title: "Programming Languages", icon: FiCode, color: "#38bdf8" },
  { id: "aiMl", title: "AI & Machine Learning", icon: FiCpu, color: "#f472b6" },
  { id: "backend", title: "Backend Engineering", icon: FiServer, color: "#34d399" },
  { id: "frontend", title: "Frontend Web Stack", icon: FiLayout, color: "#fbbf24" },
  { id: "cloudDevOps", title: "Cloud & DevOps", icon: FiCloud, color: "#a78bfa" },
];

export default function Skills() {
  const [activeTab, setActiveTab] = useState("all");

  return (
    <section id="skills" className="skills-section">
      <div className="section-header center">
        <span className="section-subtitle"><FiZap /> Technical Capabilities</span>
        <h2 className="section-title">Roadmap-Based Skill Set</h2>
        <p className="section-description">
          A structured engineering foundation spanning Core Algorithms, Machine Learning Frameworks, 
          Scalable Backend Systems, and Modern Frontend Architecture.
        </p>
      </div>

      {/* FILTER TABS */}
      <div className="skills-filter-tabs">
        <button
          className={`filter-tab-btn ${activeTab === "all" ? "active" : ""}`}
          onClick={() => setActiveTab("all")}
        >
          All Skills
        </button>
        {categoryMeta.map((cat) => (
          <button
            key={cat.id}
            className={`filter-tab-btn ${activeTab === cat.id ? "active" : ""}`}
            onClick={() => setActiveTab(cat.id)}
          >
            {cat.title}
          </button>
        ))}
      </div>

      {/* SKILL CATEGORY CARDS GRID */}
      <div className="skills-grid">
        {categoryMeta
          .filter((cat) => activeTab === "all" || activeTab === cat.id)
          .map((cat) => {
            const Icon = cat.icon;
            const skillsList = skillsData[cat.id] || [];

            return (
              <motion.div
                key={cat.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
              >
                <Tilt
                  tiltMaxAngleX={6}
                  tiltMaxAngleY={6}
                  glareEnable={true}
                  glareMaxOpacity={0.08}
                  glareColor="#38bdf8"
                  scale={1.01}
                >
                  <div className="glass-card skill-category-card">
                    <div className="skill-card-header">
                      <div className="skill-icon-badge" style={{ background: `${cat.color}20`, color: cat.color }}>
                        <Icon />
                      </div>
                      <h3>{cat.title}</h3>
                    </div>

                    <div className="skills-pill-list">
                      {skillsList.map((skill, idx) => (
                        <div className="skill-pill-item" key={idx}>
                          <span className="skill-name">{skill.name}</span>
                          <div className="skill-progress-bg">
                            <div
                              className="skill-progress-fill"
                              style={{ width: `${skill.level}%`, background: cat.color }}
                            ></div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </Tilt>
              </motion.div>
            );
          })}
      </div>

      {/* CURRENTLY LEARNING SECTION */}
      <div className="currently-learning-container">
        <div className="currently-learning-header glass-card">
          <div className="learning-badge">
            <span className="live-pulse"></span>
            <FiCompass /> ACTIVE RESEARCH & EXPANSION
          </div>
          <h3>Currently Learning & Prototyping</h3>
          <p>
            Emerging frontiers in <strong>Generative AI & Autonomous Agent Systems</strong> being actively learned 
            and deployed in personal research projects. Not listed as mastered.
          </p>
        </div>

        <div className="currently-learning-grid">
          {skillsData.currentlyLearning.map((item, idx) => (
            <motion.div
              key={idx}
              className="glass-card learning-card"
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
            >
              <div className="learning-card-top">
                <span className="learning-tag-pill">{item.tag}</span>
                <span className="learning-status-indicator">In Progress</span>
              </div>
              <h4>{item.name}</h4>
              <p>{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}