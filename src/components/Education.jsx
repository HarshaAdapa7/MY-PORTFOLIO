import { motion } from "framer-motion";
import { educationData } from "../data/education";
import { FiBookOpen, FiAward, FiCalendar, FiMapPin, FiCheckCircle } from "react-icons/fi";

export default function Education() {
  return (
    <section id="education" className="education-section">
      <div className="section-header center">
        <span className="section-subtitle"><FiBookOpen /> Academic Background</span>
        <h2 className="section-title">Education & Coursework</h2>
        <p className="section-description">
          Computer Science Engineering degree foundation at Anil Neerukonda Institute of Technology and Sciences.
        </p>
      </div>

      <div className="education-container">
        <motion.div
          className="glass-card education-card"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="edu-header">
            <div className="edu-icon-badge">
              <FiBookOpen />
            </div>
            <div className="edu-title-info">
              <span className="edu-status-badge">{educationData.status}</span>
              <h3>{educationData.degree}</h3>
              <h4 className="edu-institution">{educationData.institution}</h4>
            </div>
          </div>

          <div className="edu-meta-row">
            <span><FiCalendar /> {educationData.duration} (Graduating {educationData.graduationYear})</span>
            <span><FiMapPin /> {educationData.location}</span>
            <span className="cgpa-pill"><FiAward /> CGPA: {educationData.cgpa}</span>
          </div>

          <div className="edu-body">
            <h4>Relevant Coursework:</h4>
            <div className="coursework-grid">
              {educationData.relevantCoursework.map((course, idx) => (
                <div key={idx} className="course-pill">
                  <FiCheckCircle className="course-icon" /> {course}
                </div>
              ))}
            </div>

            <h4 style={{ marginTop: "24px" }}>Academic Highlights:</h4>
            <ul className="edu-highlights-list">
              {educationData.highlights.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
