import { motion } from "framer-motion";
import { Typewriter } from "react-simple-typewriter";
import { FiMail, FiGithub, FiLinkedin, FiDownload } from "react-icons/fi";
import profile from "../assets/profile.jpg";

export default function Hero() {
  return (
    <section id="home" className="hero">
      {/* LEFT CONTENT */}
      <motion.div
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <motion.h3 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          Welcome to my portfolio
        </motion.h3>
        
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          Hi, I’m <br />
          <span>
            <Typewriter
              words={["Harsha Adapa", "a Full Stack Developer", "a Data Analyst"]}
              loop={true}
              cursor
              cursorStyle="_"
              typeSpeed={70}
              deleteSpeed={50}
              delaySpeed={1500}
            />
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.6 }}
        >
          B.Tech 2nd-year student at ANITS, passionate about building modern web applications,
          data-driven systems, and AI-based solutions. I transform creative ideas into 
          robust digital experiences.
        </motion.p>

        <motion.div 
          className="btn-group"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.8 }}
        >
          <a className="btn primary" href="#projects">
            View Projects
          </a>

          <a className="btn" href="mailto:harshaadapa23@gmail.com">
            <FiMail /> Contact Me
          </a>
          
          <a className="btn" href="https://github.com/HarshaAdapa7" target="_blank" rel="noopener noreferrer">
            <FiGithub />
          </a>
          
          <a className="btn" href="https://www.linkedin.com/in/harsha-adapa-822b88359" target="_blank" rel="noopener noreferrer">
            <FiLinkedin />
          </a>
        </motion.div>
      </motion.div>

      {/* RIGHT IMAGE */}
      <motion.div 
        className="profile-wrapper"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, delay: 0.4, type: "spring", bounce: 0.4 }}
      >
        <img
          src={profile}
          alt="Adapa Harsha Profile"
          className="profile-img"
        />
      </motion.div>
    </section>
  );
}
