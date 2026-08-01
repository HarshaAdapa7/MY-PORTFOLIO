import { FiCpu, FiGithub, FiLinkedin, FiMail, FiHeart } from "react-icons/fi";

export default function Footer() {
  return (
    <footer className="footer-container glass-card">
      <div className="footer-content center">
        <a href="#home" className="footer-logo">
          <FiCpu /> Harsha <span className="logo-accent">Adapa</span>
        </a>
        <p className="footer-bio">
          Building intelligent AI systems, RAG architecture pipelines, and full-stack web applications.
        </p>

        <div className="footer-socials">
          <a href="https://github.com/HarshaAdapa7" target="_blank" rel="noopener noreferrer" title="GitHub">
            <FiGithub />
          </a>
          <a href="https://www.linkedin.com/in/harsha-adapa-822b88359" target="_blank" rel="noopener noreferrer" title="LinkedIn">
            <FiLinkedin />
          </a>
          <a href="mailto:harshaadapa23@gmail.com" title="Email">
            <FiMail />
          </a>
        </div>

        <div className="footer-copyright">
          <p>© {new Date().getFullYear()} Adapa Harsha. Engineered with React, Vite & Modern Glassmorphism Design.</p>
        </div>
      </div>
    </footer>
  );
}