import { motion } from "framer-motion";
import { roadmapData } from "../data/roadmap";
import { FiCheckCircle, FiClock, FiTarget, FiMapPin } from "react-icons/fi";

const stageIcons = {
  Completed: FiCheckCircle,
  "In Progress": FiClock,
  Planned: FiTarget,
};

export default function Roadmap() {
  return (
    <section id="roadmap" className="roadmap-section">
      <div className="section-header center">
        <span className="section-subtitle"><FiMapPin /> Learning Trajectory</span>
        <h2 className="section-title">AI Engineer Roadmap</h2>
        <p className="section-description">
          A structured multi-stage progression tracking mastered fundamentals, active skill acquisition, 
          and planned specialization in Generative AI and Autonomous Agentic Architectures.
        </p>
      </div>

      <div className="roadmap-timeline">
        {roadmapData.map((stageItem, stageIdx) => {
          const Icon = stageIcons[stageItem.stage] || FiCheckCircle;

          return (
            <motion.div
              key={stageItem.stage}
              className="roadmap-stage-card glass-card"
              initial={{ opacity: 0, x: stageIdx % 2 === 0 ? -40 : 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: stageIdx * 0.15 }}
            >
              {/* STAGE HEADER */}
              <div className="stage-header">
                <div className="stage-icon-circle" style={{ background: `${stageItem.color}20`, color: stageItem.color }}>
                  <Icon />
                </div>
                <div className="stage-title-info">
                  <div className="stage-badge" style={{ background: `${stageItem.color}15`, color: stageItem.color, borderColor: `${stageItem.color}40` }}>
                    {stageItem.badge}
                  </div>
                  <h3>Stage {stageIdx + 1}: {stageItem.stage}</h3>
                  <p className="stage-subtitle">{stageItem.title}</p>
                </div>
              </div>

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
