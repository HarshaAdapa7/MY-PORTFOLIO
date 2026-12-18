import { useState } from "react";
import { motion } from "framer-motion";
import {
  FiMail,
  FiPhone,
  FiMapPin,
  FiSend,
  FiGithub,
  FiLinkedin,
  FiMessageSquare,
  FiFileText,
  FiCheckCircle,
} from "react-icons/fi";
import { profileData } from "../data/profile";

export default function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", subject: "", message: "" });
  const [status, setStatus] = useState({ type: "", message: "" });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(formData.subject || "Portfolio Inquiry");
    const body = encodeURIComponent(
      `Hi Harsha,\n\nName: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`
    );

    window.location.href = `mailto:${profileData.email}?subject=${subject}&body=${body}`;

    setStatus({
      type: "success",
      message: "Email client opened with your message! You can also reach out directly via WhatsApp or LinkedIn.",
    });
    setFormData({ name: "", email: "", subject: "", message: "" });
    setTimeout(() => setStatus({ type: "", message: "" }), 6000);
  };

  return (
    <section id="contact" className="contact-section">
      <div className="section-header center">
        <span className="section-subtitle">
          <FiMail /> Open For Roles & Collaborations
        </span>
        <h2 className="section-title">Get In Touch</h2>
        <p className="section-description">
          Looking for an AI Engineer, Software Developer Intern, or collaborator on Agentic AI and scalable backend systems? Let's connect.
        </p>
      </div>

      <div className="contact-grid">
        {/* LEFT COLUMN */}
        <motion.div
          className="contact-info-column"
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
        >
          <div className="glass-card contact-info-card">
            <h3>Direct Contact Details</h3>

            <div className="contact-detail-item">
              <div className="detail-icon">
                <FiMail />
              </div>
              <div className="detail-text">
                <span className="detail-label">Email Address</span>
                <a href={`mailto:${profileData.email}`} className="detail-val">
                  {profileData.email}
                </a>
              </div>
            </div>

            <div className="contact-detail-item">
              <div className="detail-icon">
                <FiPhone />
              </div>
              <div className="detail-text">
                <span className="detail-label">Phone & WhatsApp</span>
                <a
                  href={`https://wa.me/${profileData.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="detail-val"
                >
                  {profileData.phone}
                </a>
              </div>
            </div>

            <div className="contact-detail-item">
              <div className="detail-icon">
                <FiMapPin />
              </div>
              <div className="detail-text">
                <span className="detail-label">Location</span>
                <span className="detail-val">{profileData.location}</span>
              </div>
            </div>
          </div>

          <div className="glass-card contact-social-card">
            <h3>Connect Across Platforms</h3>
            <div className="social-links-grid">
              <a
                href={profileData.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="social-card-btn linkedin"
              >
                <FiLinkedin /> <span>LinkedIn Profile</span>
              </a>

              <a
                href={profileData.github}
                target="_blank"
                rel="noopener noreferrer"
                className="social-card-btn github"
              >
                <FiGithub /> <span>GitHub Profile</span>
              </a>

              <a
                href={`https://wa.me/${profileData.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="social-card-btn whatsapp"
              >
                <FiMessageSquare /> <span>WhatsApp Chat</span>
              </a>

              <a href="#resume" className="social-card-btn resume">
                <FiFileText /> <span>ATS Resume</span>
              </a>
            </div>
          </div>
        </motion.div>

        {/* RIGHT COLUMN: FORM */}
        <motion.div
          className="contact-form-column"
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
        >
          <div className="glass-card contact-form-card">
            <h3>Send Me a Message</h3>
            <p className="form-intro">Compose an inquiry and launch directly into your mail client.</p>

            <form onSubmit={handleSubmit} className="custom-contact-form">
              <div className="form-row-2">
                <div className="form-group">
                  <label htmlFor="name">Your Name *</label>
                  <input
                    id="name"
                    type="text"
                    name="name"
                    placeholder="e.g. Priya Sharma"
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
                    placeholder="e.g. priya@company.com"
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
                  placeholder="e.g. AI Engineer / Software Developer Opportunity"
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
                  placeholder="Write your message or project inquiry here..."
                  value={formData.message}
                  onChange={handleChange}
                  required
                  className="form-textarea"
                ></textarea>
              </div>

              <button type="submit" className="btn btn-primary glow-btn submit-btn">
                <FiSend /> Send Message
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
