import { motion, AnimatePresence } from "framer-motion";
import { FiX, FiLayers, FiCheckCircle, FiExternalLink, FiGithub, FiTrendingUp, FiTarget, FiCpu } from "react-icons/fi";

export default function ProjectModal({ project, onClose }) {
  if (!project) return null;

  return (
    <AnimatePresence>
      <div className="modal-overlay" onClick={onClose}>
        <motion.div
          className="modal-content glass-card"
          initial={{ opacity: 0, scale: 0.92, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.92, y: 20 }}
          onClick={(e) => e.stopPropagation()}
        >
          {/* MODAL HEADER */}
          <div className="modal-header">
            <div className="modal-title-area">
              <div className="modal-badges-row">
                <span className="modal-badge status">{project.status}</span>
                <span className="modal-badge category">{project.category}</span>
              </div>
              <h3>{project.title}</h3>
            </div>
            <button className="modal-close-btn" onClick={onClose} aria-label="Close Modal">
              <FiX />
            </button>
          </div>

          {/* MODAL BODY */}
          <div className="modal-body">
            <div className="modal-image-container">
              <img src={project.thumbnail} alt={project.title} className="modal-thumbnail" />
            </div>

            {/* PROBLEM & SOLUTION */}
            <div className="modal-two-col">
              <div className="modal-box problem">
                <h4><FiTarget /> Problem Statement</h4>
                <p>{project.problem}</p>
              </div>
              <div className="modal-box solution">
                <h4><FiCpu /> Technical Solution</h4>
                <p>{project.solution}</p>
              </div>
            </div>

            {/* MEASURABLE METRICS */}
            {project.metrics && project.metrics.length > 0 && (
              <div className="modal-section">
                <h4><FiTrendingUp /> Measurable Results & Specifications</h4>
                <div className="modal-metrics-grid">
                  {project.metrics.map((metric, idx) => (
                    <div key={idx} className="modal-metric-card">
                      <span className="metric-card-val">{metric.value}</span>
                      <span className="metric-card-lbl">{metric.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* SYSTEM ARCHITECTURE */}
            {project.architecture && (
              <div className="modal-section">
                <h4><FiLayers /> System Architecture & Data Flow</h4>
                <div className="architecture-box">
                  <div className="architecture-label">Flowchart / Pipeline:</div>
                  <code className="architecture-diagram">{project.architecture.diagram}</code>
                </div>
                {project.architecture.details && (
                  <ul className="architecture-details">
                    {project.architecture.details.map((item, idx) => (
                      <li key={idx}>
                        <FiCheckCircle className="check-icon" /> {item}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}

            {/* KEY FEATURES */}
            <div className="modal-section">
              <h4>⚡ Key Engineering Features</h4>
              <ul className="features-list">
                {project.features.map((feat, idx) => (
                  <li key={idx}>{feat}</li>
                ))}
              </ul>
            </div>

            {/* TECHNOLOGIES */}
            <div className="modal-section">
              <h4>🛠️ Technologies & Libraries</h4>
              <div className="tags-container">
                {project.tags.map((tag, idx) => (
                  <span className="tech-badge" key={idx}>{tag}</span>
                ))}
              </div>
            </div>
          </div>

          {/* MODAL FOOTER */}
          <div className="modal-footer">
            {project.demo && (
              <a className="btn btn-primary" href={project.demo} target="_blank" rel="noopener noreferrer">
                <FiExternalLink /> Live Demo
              </a>
            )}
            {project.github && (
              <a className="btn btn-secondary" href={project.github} target="_blank" rel="noopener noreferrer">
                <FiGithub /> View Source Code
              </a>
            )}
            <button className="btn btn-outline" onClick={onClose}>
              Close
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
