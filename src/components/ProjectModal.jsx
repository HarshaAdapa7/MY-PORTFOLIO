import { motion, AnimatePresence } from "framer-motion";
import { FiX, FiLayers, FiCheckCircle, FiExternalLink, FiGithub } from "react-icons/fi";

export default function ProjectModal({ project, onClose }) {
  if (!project) return null;

  return (
    <AnimatePresence>
      <div className="modal-overlay" onClick={onClose}>
        <motion.div
          className="modal-content glass-card"
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          onClick={(e) => e.stopPropagation()}
        >
          {/* MODAL HEADER */}
          <div className="modal-header">
            <div className="modal-title-area">
              <span className="modal-badge">{project.status}</span>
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

            <div className="modal-section">
              <h4><FiLayers /> System Architecture Diagram</h4>
              <div className="architecture-box">
                <code className="architecture-diagram">{project.architecture.diagram}</code>
              </div>
              <ul className="architecture-details">
                {project.architecture.details.map((item, idx) => (
                  <li key={idx}>
                    <FiCheckCircle className="check-icon" /> {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="modal-section">
              <h4>🎯 Problem Statement</h4>
              <p>{project.problem}</p>
            </div>

            <div className="modal-section">
              <h4>💡 Technical Solution</h4>
              <p>{project.solution}</p>
            </div>

            <div className="modal-section">
              <h4>⚡ Key Features</h4>
              <ul className="features-list">
                {project.features.map((feat, idx) => (
                  <li key={idx}>{feat}</li>
                ))}
              </ul>
            </div>

            <div className="modal-section">
              <h4>🛠️ Technologies Used</h4>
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
                <FiGithub /> Source Code
              </a>
            )}
            <button className="btn btn-outline" onClick={onClose}>
              Close Preview
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
