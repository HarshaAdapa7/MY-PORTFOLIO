import { useState } from "react";
import { motion } from "framer-motion";
import { skillsData } from "../data/skills";
import { FiCode, FiCpu, FiServer, FiLayout, FiCloud, FiActivity, FiCompass, FiZap } from "react-icons/fi";
import Tilt from "react-parallax-tilt";

const categoryMeta = [
  { id: "programming", title: "Programming", icon: FiCode, color: "#38bdf8" },
  { id: "machineLearning", title: "Machine Learning", icon: FiActivity, color: "#f59e0b" },
  { id: "deepLearning", title: "Deep Learning", icon: FiCpu, color: "#f43f5e" },
  { id: "backend", title: "Backend Engineering", icon: FiServer, color: "#10b981" },
  { id: "frontend", title: "Frontend Web Stack", icon: FiLayout, color: "#06b6d4" },
  { id: "devOpsCloud", title: "DevOps & Cloud", icon: FiCloud, color: "#a855f7" },
];

export default function Skills() {
  const [activeTab, setActiveTab] = useState("all");

  return (
    <section id="skills" className="skills-section">
      <div className="section-header center">
        <span className="section-subtitle"><FiZap /> Technical Competencies</span>
        <h2 className="section-title">Skills & Capabilities</h2>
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
          All Categories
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
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4 }}
              >
                <Tilt
                  tiltMaxAngleX={6}
                  tiltMaxAngleY={6}
                  glareEnable={true}
                  glareMaxOpacity={0.06}
                  glareColor="#38bdf8"
                  scale={1.01}
                >
                  <div className="glass-card skill-category-card">
                    <div className="skill-card-header">
                      <div className="skill-icon-badge" style={{ background: `${cat.color}18`, color: cat.color }}>
                        <Icon />
                      </div>
                      <h3>{cat.title}</h3>
                    </div>

                    <div className="skills-pill-list">
                      {skillsList.map((skill, idx) => (
                        <div className="skill-pill-item" key={idx}>
                          <div className="skill-item-header">
                            <span className="skill-name">{skill.name}</span>
                            <span className="skill-level-text">{skill.level}%</span>
                          </div>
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
          <h3>Generative AI & Agentic Systems (Currently Learning)</h3>
          <p>
            Emerging frontiers in <strong>Generative AI, Vector Search, and Autonomous Multi-Agent Graphs</strong> 
            actively being learned and prototyped. Not listed as mastered.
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
              transition={{ duration: 0.35, delay: idx * 0.06 }}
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