import { motion } from "framer-motion";
import { Typewriter } from "react-simple-typewriter";
import { FiMail, FiGithub, FiLinkedin, FiArrowDownRight, FiCpu, FiMessageSquare, FiFileText } from "react-icons/fi";
import Tilt from "react-parallax-tilt";
import profile from "../assets/profile.jpg";

export default function Hero() {
  return (
    <section id="home" className="hero-section">
      <div className="hero-container">
        {/* LEFT HERO TEXT CONTENT */}
        <motion.div
          className="hero-text-content"
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <motion.div
            className="hero-badge-pill"
            initial={{ opacity: 0, y: -15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <span className="pulse-dot"></span>
            <span className="badge-text"><FiCpu className="badge-icon" /> AI Engineer | AI Full-Stack Engineer</span>
          </motion.div>

          <motion.h1
            className="hero-heading"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            Hi, I’m <span className="gradient-text">Harsha Adapa</span>
            <br />
            <span className="typewriter-wrapper">
              <Typewriter
                words={[
                  "AI Engineer",
                  "AI Full-Stack Engineer",
                  "Machine Learning Developer",
                  "Backend & Cloud Architect"
                ]}
                loop={true}
                cursor
                cursorStyle="|"
                typeSpeed={55}
                deleteSpeed={35}
                delaySpeed={1800}
              />
            </span>
          </motion.h1>

          <motion.p
            className="hero-description"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            Building intelligent, scalable applications that combine <strong>Machine Learning models, 
            FastAPI microservices, modern React frontends</strong>, and <strong>Generative AI pipelines</strong>. 
            Focused on production-grade systems for top product companies and high-growth AI startups.
          </motion.p>

          {/* QUICK METRICS */}
          <motion.div
            className="hero-metrics"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
          >
            <div className="metric-pill">
              <span className="metric-val">9.36</span>
              <span className="metric-lbl">CGPA @ ANITS</span>
            </div>
            <div className="metric-pill">
              <span className="metric-val">300+</span>
              <span className="metric-lbl">DSA Problems Solved</span>
            </div>
            <div className="metric-pill">
              <span className="metric-val">8+</span>
              <span className="metric-lbl">Production Apps</span>
            </div>
          </motion.div>

          {/* HERO BUTTON GROUP */}
          <motion.div
            className="hero-btn-group"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.6 }}
          >
            <a className="btn btn-primary glow-btn" href="#projects">
              Explore Projects <FiArrowDownRight />
            </a>

            <a className="btn btn-secondary glass-btn" href="https://github.com/HarshaAdapa7" target="_blank" rel="noopener noreferrer">
              <FiGithub /> GitHub Profile
            </a>

            <a className="btn btn-secondary glass-btn" href="#resume">
              <FiFileText /> View Resume
            </a>

            <a className="btn btn-secondary glass-btn" href="#contact">
              <FiMail /> Contact Me
            </a>

            <div className="hero-social-icons">
              <a
                className="social-icon-btn"
                href="https://www.linkedin.com/in/harsha-adapa-822b88359"
                target="_blank"
                rel="noopener noreferrer"
                title="LinkedIn Profile"
              >
                <FiLinkedin />
              </a>

              <a
                className="social-icon-btn"
                href="https://wa.me/919515445632"
                target="_blank"
                rel="noopener noreferrer"
                title="WhatsApp Direct Chat"
              >
                <FiMessageSquare />
              </a>
            </div>
          </motion.div>
        </motion.div>

        {/* RIGHT HERO PROFILE AVATAR WITH 3D TILT */}
        <motion.div
          className="hero-avatar-wrapper"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3, type: "spring", bounce: 0.2 }}
        >
          {/* Subtle Animated 3D Aura */}
          <div className="avatar-3d-aura"></div>
          
          <Tilt
            perspective={1000}
            tiltMaxAngleX={8}
            tiltMaxAngleY={8}
            glareEnable={true}
            glareMaxOpacity={0.06}
            glareColor="#38bdf8"
            scale={1.02}
            transitionSpeed={1000}
            style={{ width: "100%", display: "flex", justifyContent: "center" }}
          >
            <div className="avatar-card glass-card 3d-card">
              <div className="avatar-image-frame">
                <img
                  src={profile}
                  alt="Harsha Adapa — AI Engineer"
                  className="hero-avatar-img"
                />
              </div>
            </div>
          </Tilt>
        </motion.div>
      </div>
    </section>
  );
}
