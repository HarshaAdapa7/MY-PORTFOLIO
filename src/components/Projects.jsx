import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { projectsData } from "../data/projects";
import { FiExternalLink, FiGithub, FiLayers, FiCode, FiStar } from "react-icons/fi";
import Tilt from "react-parallax-tilt";
import ProjectModal from "./ProjectModal";

export default function Projects({ externalProject, onClearExternalProject }) {
  const [activeCategory, setActiveCategory] = useState("All Projects");
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    if (externalProject) {
      setSelectedProject(externalProject);
    }
  }, [externalProject]);

  const handleCloseModal = () => {
    setSelectedProject(null);
    onClearExternalProject?.();
  };

  const categories = ["All Projects", "Agentic AI", "Full-Stack", "AI/ML & Data"];

  const filteredProjects =
    activeCategory === "All Projects"
      ? projectsData
      : projectsData.filter((p) => p.category === activeCategory);

  return (
    <section id="projects" className="projects-section">
      <div className="section-header center">
        <span className="section-subtitle">
          <FiCode /> Engineering Showcase
        </span>
        <h2 className="section-title">Featured Projects & Architectures</h2>
        <p className="section-description">
          Multi-agent AI environments, retail intelligence orchestration, full-stack academic operations, and applied ML systems.
        </p>
      </div>

      {/* CATEGORY TABS */}
      <div className="project-tabs">
        {categories.map((cat) => (
          <button
            key={cat}
            className={`project-tab-btn ${activeCategory === cat ? "active" : ""}`}
            onClick={() => setActiveCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* PROJECTS GRID */}
      <div className="projects-grid">
        {filteredProjects.map((project, idx) => (
          <motion.div
            key={project.id || idx}
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: idx * 0.05 }}
          >
            <Tilt
              tiltMaxAngleX={5}
              tiltMaxAngleY={5}
              glareEnable={true}
              glareMaxOpacity={0.07}
              glareColor="#38bdf8"
              scale={1.01}
            >
              <div className={`glass-card project-card ${project.flagship ? "flagship-card" : ""}`}>
                {/* THUMBNAIL */}
                <div className="project-thumbnail-wrapper">
                  <img src={project.thumbnail} alt={project.title} className="project-img" />
                  <div className="project-badges-overlay">
                    {project.flagship ? (
                      <span className="flagship-badge">
                        <FiStar /> Flagship
                      </span>
                    ) : (
                      <span />
                    )}
                    <span className="project-status-badge">{project.badge || project.status}</span>
                  </div>
                </div>

                {/* CONTENT */}
                <div className="project-card-body">
                  <h3>{project.title}</h3>

                  <div className="problem-solution-box">
                    <p className="problem-text">
                      <strong>Problem:</strong> {project.problem}
                    </p>
                    <p className="solution-text">
                      <strong>Solution:</strong> {project.solution}
                    </p>
                  </div>

                  {/* KEY METRICS PREVIEW */}
                  {project.metrics && project.metrics.length > 0 && (
                    <div className="project-metrics-preview">
                      {project.metrics.slice(0, 2).map((m, i) => (
                        <div key={i} className="metric-chip">
                          <span className="chip-label">{m.label}:</span>
                          <span className="chip-val">{m.value}</span>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* TECH TAGS */}
                  <div className="project-tech-tags">
                    {project.tags.map((tag, i) => (
                      <span className="tech-pill" key={i}>
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* ACTIONS */}
                  <div className="project-card-actions">
                    {project.github && (
                      <a
                        className="btn-action"
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        title="GitHub Repository"
                      >
                        <FiGithub /> Code
                      </a>
                    )}
                    {project.demo && (
                      <a
                        className="btn-action primary"
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        title="Live Demo"
                      >
                        <FiExternalLink /> Live Demo
                      </a>
                    )}
                    <button
                      className="btn-action architecture-btn"
                      onClick={() => setSelectedProject(project)}
                      title="View System Architecture Diagram"
                    >
                      <FiLayers /> Architecture
                    </button>
                  </div>
                </div>
              </div>
            </Tilt>
          </motion.div>
        ))}
      </div>

      {/* ARCHITECTURE MODAL POPUP */}
      {selectedProject && <ProjectModal project={selectedProject} onClose={handleCloseModal} />}
    </section>
  );
}
