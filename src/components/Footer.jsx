import { FiCpu, FiGithub, FiLinkedin, FiMail } from "react-icons/fi";
import { profileData } from "../data/profile";

export default function Footer() {
  return (
    <footer className="footer-container glass-card">
      <div className="footer-content center">
        <a href="#home" className="footer-logo">
          <FiCpu /> {profileData.fullName}
        </a>
        <p className="footer-bio">
          {profileData.headline} — Designing scalable LLMs, RAG, Multi-Agent Systems, and reliable backend architectures.
        </p>

        <div className="footer-socials">
          <a href={profileData.github} target="_blank" rel="noopener noreferrer" title="GitHub">
            <FiGithub />
          </a>
          <a href={profileData.linkedin} target="_blank" rel="noopener noreferrer" title="LinkedIn">
            <FiLinkedin />
          </a>
          <a href={`mailto:${profileData.email}`} title="Email">
            <FiMail />
          </a>
        </div>

        <div className="footer-copyright">
          <p>
            © {new Date().getFullYear()} {profileData.fullName}. {profileData.location}.
          </p>
        </div>
      </div>
    </footer>
  );
}
