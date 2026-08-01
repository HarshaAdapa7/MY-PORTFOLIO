import { useState } from "react";
import { motion } from "framer-motion";
import { FiMail, FiPhone, FiMapPin, FiSend, FiGithub, FiLinkedin, FiMessageSquare, FiFileText, FiCheckCircle } from "react-icons/fi";

export default function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", subject: "", message: "" });
  const [status, setStatus] = useState({ type: "", message: "" });
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitting(true);

    // Simulate submission state or connect to Web3Forms/Formspree
    setTimeout(() => {
      setStatus({
        type: "success",
        message: "Thank you! Your message has been sent successfully. I will get back to you shortly."
      });
      setFormData({ name: "", email: "", subject: "", message: "" });
      setSubmitting(false);

      setTimeout(() => setStatus({ type: "", message: "" }), 5000);
    }, 1000);
  };

  return (
    <section id="contact" className="contact-section">
      <div className="section-header center">
        <span className="section-subtitle"><FiMail /> Open For Opportunities</span>
        <h2 className="section-title">Get In Touch</h2>
        <p className="section-description">
          Whether you are looking for an AI/LLM Engineer Intern, full-stack collaborator, 
          or want to discuss project ideas, my inbox is always open.
        </p>
      </div>

      <div className="contact-grid">
        {/* LEFT COLUMN: CONTACT CARDS & QUICK LINKS */}
        <motion.div
          className="contact-info-column"
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="glass-card contact-info-card">
            <h3>Direct Contact Details</h3>
            
            <div className="contact-detail-item">
              <div className="detail-icon"><FiMail /></div>
              <div className="detail-text">
                <span className="detail-label">Email Address</span>
                <a href="mailto:harshaadapa23@gmail.com" className="detail-val">harshaadapa23@gmail.com</a>
              </div>
            </div>

            <div className="contact-detail-item">
              <div className="detail-icon"><FiPhone /></div>
              <div className="detail-text">
                <span className="detail-label">Phone & WhatsApp</span>
                <a href="https://wa.me/919515445632" target="_blank" rel="noopener noreferrer" className="detail-val">+91 9515445632</a>
              </div>
            </div>

            <div className="contact-detail-item">
              <div className="detail-icon"><FiMapPin /></div>
              <div className="detail-text">
                <span className="detail-label">Location</span>
                <span className="detail-val">Visakhapatnam, Andhra Pradesh, India</span>
              </div>
            </div>
          </div>

          {/* SOCIAL & QUICK ACTION LINKS */}
          <div className="glass-card contact-social-card">
            <h3>Connect Across Platforms</h3>
            <div className="social-links-grid">
              <a
                href="https://www.linkedin.com/in/harsha-adapa-822b88359"
                target="_blank"
                rel="noopener noreferrer"
                className="social-card-btn linkedin"
              >
                <FiLinkedin /> <span>LinkedIn Profile</span>
              </a>

              <a
                href="https://github.com/HarshaAdapa7"
                target="_blank"
                rel="noopener noreferrer"
                className="social-card-btn github"
              >
                <FiGithub /> <span>GitHub Profile</span>
              </a>

              <a
                href="https://wa.me/919515445632"
                target="_blank"
                rel="noopener noreferrer"
                className="social-card-btn whatsapp"
              >
                <FiMessageSquare /> <span>WhatsApp Chat</span>
              </a>

              <a
                href="#resume"
                className="social-card-btn resume"
              >
                <FiFileText /> <span>Resume PDF</span>
              </a>
            </div>
          </div>
        </motion.div>

        {/* RIGHT COLUMN: CONTACT FORM */}
        <motion.div
          className="contact-form-column"
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="glass-card contact-form-card">
            <h3>Send Me a Message</h3>
            <p className="form-intro">Fill out the form below and I will respond within 24 hours.</p>

            <form onSubmit={handleSubmit} className="custom-contact-form">
              <div className="form-row-2">
                <div className="form-group">
                  <label htmlFor="name">Your Name *</label>
                  <input
                    id="name"
                    type="text"
                    name="name"
                    placeholder="e.g. Alex Rivera"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="form-input"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="email">Your Email *</label>
                  <input
                    id="email"
                    type="email"
                    name="email"
                    placeholder="e.g. alex@company.com"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="form-input"
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="subject">Subject *</label>
                <input
                  id="subject"
                  type="text"
                  name="subject"
                  placeholder="e.g. AI Engineering Internship Opportunity"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  className="form-input"
                />
              </div>

              <div className="form-group">
                <label htmlFor="message">Message *</label>
                <textarea
                  id="message"
                  name="message"
                  rows="5"
                  placeholder="Write your message or inquiry here..."
                  value={formData.message}
                  onChange={handleChange}
                  required
                  className="form-textarea"
                ></textarea>
              </div>

              <button
                type="submit"
                className="btn btn-primary glow-btn submit-btn"
                disabled={submitting}
              >
                {submitting ? (
                  <span>Sending Message...</span>
                ) : (
                  <>
                    <FiSend /> Send Message
                  </>
                )}
              </button>

              {status.message && (
                <div className={`form-status-alert ${status.type}`}>
                  <FiCheckCircle /> {status.message}
                </div>
              )}
            </form>
          </div>
        </motion.div>
      </div>
    </section>
  );
}