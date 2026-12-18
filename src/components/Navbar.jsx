import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiMenu, FiX, FiFileText, FiCpu, FiZap } from "react-icons/fi";
import ThemeToggle from "./ThemeToggle";

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Experience", href: "#experience" },
  { name: "Projects", href: "#projects" },
  { name: "Achievements", href: "#achievements" },
  { name: "Education", href: "#education" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar({ onOpenAI }) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);

      const sections = navLinks.map((link) => link.href.substring(1));
      const scrollPosition = window.scrollY + 200;

      for (let i = sections.length - 1; i >= 0; i--) {
        const sectionEl = document.getElementById(sections[i]);
        if (sectionEl && sectionEl.offsetTop <= scrollPosition) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className={`navbar-header ${scrolled ? "scrolled" : ""}`}>
      <nav className="navbar-container glass-nav">
        {/* LOGO */}
        <a href="#home" className="nav-logo">
          <span className="logo-icon">
            <FiCpu />
          </span>
          <span className="logo-text">
            Harsha <span className="logo-accent">Adapa</span>
          </span>
        </a>

        {/* DESKTOP NAV LINKS */}
        <ul className="nav-links desktop">
          {navLinks.map((link) => (
            <li key={link.name}>
              <a
                href={link.href}
                className={activeSection === link.href.substring(1) ? "active" : ""}
                onClick={() => setActiveSection(link.href.substring(1))}
              >
                {link.name}
              </a>
            </li>
          ))}
        </ul>

        {/* ACTIONS */}
        <div className="nav-actions">
          <ThemeToggle />

          <button type="button" className="nav-ai-btn" onClick={() => onOpenAI?.()}>
            <FiZap /> <span>AI Copilot</span>
          </button>

          <a href="#resume" className="nav-resume-btn">
            <FiFileText /> <span>Resume</span>
          </a>

          {/* MOBILE MENU TOGGLE */}
          <button
            className="mobile-menu-btn"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle Menu"
          >
            {isOpen ? <FiX /> : <FiMenu />}
          </button>
        </div>
      </nav>

      {/* MOBILE NAV DRAWER */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="mobile-drawer glass-card"
          >
            <ul>
              {navLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    onClick={() => {
                      setIsOpen(false);
                      setActiveSection(link.href.substring(1));
                    }}
                  >
                    {link.name}
                  </a>
                </li>
              ))}
              <li>
                <button
                  type="button"
                  className="mobile-ai-link"
                  onClick={() => {
                    setIsOpen(false);
                    onOpenAI?.();
                  }}
                >
                  <FiZap /> Open AI Assistant
                </button>
              </li>
              <li>
                <a
                  href="#resume"
                  className="mobile-resume-link"
                  onClick={() => setIsOpen(false)}
                >
                  <FiFileText /> View / Print Resume
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
