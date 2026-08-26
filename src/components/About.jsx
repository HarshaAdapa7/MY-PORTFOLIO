import { motion } from "framer-motion";
import { FiUser, FiCode, FiCpu, FiServer, FiTarget, FiAward, FiCheckCircle } from "react-icons/fi";

export default function About() {
  return (
    <section id="about" className="about-section">
      <div className="section-header center">
        <span className="section-subtitle"><FiUser /> Background & Technical Focus</span>
        <h2 className="section-title">About Me</h2>
        <p className="section-description">
          Building real-world AI-powered software systems, combining machine learning, 
          deep learning, backend engineering, cloud, and generative AI.
        </p>
      </div>

      <div className="about-container">
        <motion.div
          className="glass-card about-card"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="about-statement-box">
            <p className="about-lead">
              I am a Computer Science undergraduate at <strong>Anil Neerukonda Institute of Technology and Sciences (ANITS)</strong> with a 
              <strong> 9.36 CGPA</strong>, focused on engineering scalable, intelligent software systems from model conception to production API deployment.
            </p>
          </div>

          <div className="about-grid">
            <div className="about-column">
              <div className="about-pillar">
                <div className="pillar-icon"><FiCpu /></div>
                <div>
                  <h4>Applied AI & Machine Learning</h4>
                  <p>
                    Experience designing NLP classification pipelines (TF-IDF, SVM with &gt;92% accuracy) and real-time computer vision queue density simulations with OpenCV.
                  </p>
                </div>
              </div>

              <div className="about-pillar">
                <div className="pillar-icon"><FiServer /></div>
                <div>
                  <h4>Robust Backend & Cloud Services</h4>
                  <p>
                    Building high-throughput asynchronous REST APIs using FastAPI and Node.js/Express, paired with PostgreSQL data modeling and Docker containerization.
                  </p>
                </div>
              </div>
            </div>

            <div className="about-column">
              <div className="about-pillar">
                <div className="pillar-icon"><FiCode /></div>
                <div>
                  <h4>Strong Algorithmic Foundation</h4>
                  <p>
                    Active problem solver with <strong>300+ algorithm challenges solved</strong> across LeetCode and HackerRank, mastering Dynamic Programming, Trees, Graphs, and Hash Structures.
                  </p>
                </div>
              </div>

              <div className="about-pillar">
                <div className="pillar-icon"><FiTarget /></div>
                <div>
                  <h4>Real-World Problem Solving</h4>
                  <p>
                    Hackathon finalist and active open-source contributor focused on solving practical challenges in urban logistics, automated verification, and healthcare accessibility.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="about-highlights-row">
            <div className="highlight-item">
              <FiCheckCircle className="highlight-icon" /> <span>Targeting AI Engineer / AI Full-Stack Roles</span>
            </div>
            <div className="highlight-item">
              <FiCheckCircle className="highlight-icon" /> <span>Prototyping RAG Pipelines & Agentic Workflows</span>
            </div>
            <div className="highlight-item">
              <FiCheckCircle className="highlight-icon" /> <span>Available for Internships & Full-Time Positions</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
