import { motion } from "framer-motion";
import { roadmapData } from "../data/roadmap";
import { FiCheckCircle, FiClock, FiTarget, FiMapPin, FiArrowRight } from "react-icons/fi";

const stageIcons = {
  Completed: FiCheckCircle,
  Current: FiClock,
  "Advanced AI Track": FiTarget,
};

export default function Roadmap() {
  return (
    <section id="roadmap" className="roadmap-section">
      <div className="section-header center">
        <span className="section-subtitle"><FiMapPin /> Learning Trajectory</span>
        <h2 className="section-title">AI Engineer Roadmap</h2>
        <p className="section-description">
          A structured progression from core programming and backend fundamentals to applied machine learning 
          and advanced generative AI / multi-agent systems.
        </p>
      </div>

      <div className="roadmap-timeline">
        {roadmapData.map((stageItem, stageIdx) => {
          const Icon = stageIcons[stageItem.stage] || FiCheckCircle;

          return (
            <motion.div
              key={stageItem.stage}
              className="roadmap-stage-card glass-card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: stageIdx * 0.12 }}
            >
              {/* STAGE HEADER */}
              <div className="stage-header">
                <div className="stage-icon-circle" style={{ background: `${stageItem.color}18`, color: stageItem.color }}>
                  <Icon />
                </div>
                <div className="stage-title-info">
                  <div className="stage-badge" style={{ background: `${stageItem.color}15`, color: stageItem.color, borderColor: `${stageItem.color}35` }}>
                    {stageItem.badge}
                  </div>
                  <h3>Stage {stageIdx + 1}: {stageItem.stage}</h3>
                  <p className="stage-subtitle">{stageItem.title}</p>
                </div>
              </div>

              {/* STEP PROGRESSION BAR (FOR ADVANCED TRACK) */}
              {stageItem.progression && (
                <div className="roadmap-progression-flow">
                  <div className="flow-title">Learning Track Sequence:</div>
                  <div className="flow-steps-container">
                    {stageItem.progression.map((step, idx) => (
                      <div key={idx} className="flow-step-item">
                        <span className="flow-step-badge">{step}</span>
                        {idx < stageItem.progression.length - 1 && (
                          <FiArrowRight className="flow-arrow" />
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* SKILLS GRID INSIDE STAGE */}
              <div className="stage-skills-grid">
                {stageItem.skills.map((skill, sIdx) => (
                  <div key={sIdx} className="stage-skill-item">
                    <div className="skill-dot" style={{ background: stageItem.color }}></div>
                    <div className="skill-info">
                      <h4>{skill.name}</h4>
                      <p>{skill.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
