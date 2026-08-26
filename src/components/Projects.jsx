import { useState } from "react";
import { motion } from "framer-motion";
import { projectsData } from "../data/projects";
import { FiExternalLink, FiGithub, FiLayers, FiCode, FiStar, FiCheckCircle } from "react-icons/fi";
import Tilt from "react-parallax-tilt";
import ProjectModal from "./ProjectModal";

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState("Featured AI Projects");
  const [selectedProject, setSelectedProject] = useState(null);

  const categories = [
    "Featured AI Projects",
    "Machine Learning Projects",
    "Full-Stack Projects",
    "Currently Building",
    "All Projects"
  ];

  const filteredProjects = activeCategory === "All Projects"
    ? projectsData
    : projectsData.filter((p) => p.category === activeCategory);

  return (
    <section id="projects" className="projects-section">
      <div className="section-header center">
        <span className="section-subtitle"><FiCode /> Engineering Portfolio</span>
        <h2 className="section-title">AI & Software Projects</h2>
        <p className="section-description">
          Real-world machine learning pipelines, computer vision systems, healthcare assistants, 
          and production full-stack platforms with verifiable architecture and measurable results.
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
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: idx * 0.07 }}
          >
            <Tilt
              tiltMaxAngleX={6}
              tiltMaxAngleY={6}
              glareEnable={true}
              glareMaxOpacity={0.08}
              glareColor="#22d3ee"
              scale={1.01}
            >
              <div className={`glass-card project-card ${project.flagship ? "flagship-card" : ""}`}>
                {/* THUMBNAIL */}
                <div className="project-thumbnail-wrapper">
                  <img src={project.thumbnail} alt={project.title} className="project-img" />
                  <div className="project-badges-overlay">
                    {project.flagship && (
                      <span className="flagship-badge"><FiStar /> Flagship Project</span>
                    )}
                    <span className="project-status-badge">{project.status}</span>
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
                      <span className="tech-pill" key={i}>{tag}</span>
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
      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </section>
  );
}
