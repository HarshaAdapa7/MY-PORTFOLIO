import { motion } from "framer-motion";
import { FiExternalLink, FiGithub } from "react-icons/fi";
import Tilt from "react-parallax-tilt";

const projectsList = [
  {
    title: "📰 Fake News Detection System",
    desc: "ML-based fake news classification using NLP, TF-IDF and SVM with a Streamlit web interface for real-time predictions.",
    tags: ["NLP", "ML", "SVM", "TF-IDF", "Streamlit"],
    demo: "https://news-detection-fake-real.onrender.com",
    github: "https://github.com/HarshaAdapa7/NEWS-DETECTION-FAKE-REAL-",
  },
  {
    title: "🚦 Traffic Management System",
    desc: "AI-powered real-time traffic monitoring dashboard with queue-based simulation and 4-way intersection matrix logic.",
    tags: ["Python", "OpenCV", "AI", "Traffic Simulation"],
    github: "https://github.com/HarshaAdapa7/Trafic-Management-System-",
  },
  {
    title: "🏥 Arogya Mitra",
    desc: "AI-based healthcare assistant with multilingual voice/text, hospital discovery, medicine reminders using Azure AI.",
    tags: ["Azure AI", "NLP", "Speech", "Healthcare"],
    demo: "https://1drv.ms/v/c/11e9fc7af942e3f1/IQBW5KPC7IiNSoM1W-Bzxh1IAak3eFN8XW6L9Umr_sEjjZc",
  },
  {
    title: "✍️ Blogging Platform",
    desc: "A premium social blogging ecosystem featuring real-time live viewer counts, floating clap animations, and AI voice dictation support.",
    tags: ["JavaScript", "React", "Node.js", "AI", "Real-Time"],
    github: "https://github.com/HarshaAdapa7/Blogging-Platform",
  },
  {
    title: "🌍 Earthquake Analysis",
    desc: "Power BI dashboards visualizing global earthquake trends, magnitude, frequency and geographic impact.",
    tags: ["Power BI", "Analytics", "Visualization"],
    demo: "https://drive.google.com/drive/folders/1qrqvhexYQeRKScBehFwiPXiQ6ZmkNppI",
    github: "https://github.com/HarshaAdapa7/Earth-Quake-Analysis",
  },
  {
    title: "📝 Quiz Application",
    desc: "Interactive student evaluation dashboard with comprehensive profile analytics and secure API backend integrations.",
    tags: ["JavaScript", "Backend API", "Education"],
    github: "https://github.com/HarshaAdapa7/quiz-application-",
  },
  {
    title: "🛒 E-commerce Platform",
    desc: "Robust online shopping interface handling product listings, secure interactions, and smooth user checkout experiences.",
    tags: ["JavaScript", "React", "E-commerce"],
    github: "https://github.com/HarshaAdapa7/E-commerce",
  },
  {
    title: "🐉 Dragon Game",
    desc: "A fun and interactive game built locally using Python for entertainment and learning physics-based movements.",
    tags: ["Python", "Game Dev", "PyGame"],
    github: "https://github.com/HarshaAdapa7/Dragon-Game",
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 },
  },
};

const cardVariant = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 100 } },
};

export default function Projects() {
  return (
    <motion.section
      id="projects"
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.1 }}
    >
      <h2>Featured Projects</h2>

      <div className="grid-container">
        {projectsList.map((proj, idx) => (
          <motion.div variants={cardVariant} key={idx} style={{ height: "100%" }}>
            <Tilt 
              tiltMaxAngleX={8} 
              tiltMaxAngleY={8} 
              glareEnable={true} 
              glareMaxOpacity={0.15} 
              glareColor="#22d3ee" 
              glarePosition="all"
              scale={1.02}
              transitionSpeed={400}
              style={{ height: "100%" }}
            >
              <div className="card" style={{ height: "100%" }}>
                <h3>{proj.title}</h3>
                <p>{proj.desc}</p>

                <div className="card-footer">
                  {proj.tags.map((tag, i) => (
                    <span className="tag" key={i}>{tag}</span>
                  ))}
                </div>

                <div className="card-actions">
                  {proj.demo && (
                    <a className="action-btn" href={proj.demo} target="_blank" rel="noopener noreferrer">
                      <FiExternalLink /> Live Demo
                    </a>
                  )}
                  {proj.github && (
                    <a className="action-btn" href={proj.github} target="_blank" rel="noopener noreferrer">
                      <FiGithub /> Source Code
                    </a>
                  )}
                </div>
              </div>
            </Tilt>
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
}
