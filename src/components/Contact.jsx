import { motion } from "framer-motion";
import { FiMail, FiPhone, FiMapPin, FiSend } from "react-icons/fi";
import { useState } from "react";

export default function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Placeholder submission logic
    // To make this fully functional without backend code, use Formspree or Web3Forms
    // Example: fetch("https://api.web3forms.com/submit", { method: "POST", body: new FormData(e.target) })
    setStatus("Message sent successfully!");
    setFormData({ name: "", email: "", message: "" });
    setTimeout(() => setStatus(""), 3000);
  };

  return (
    <motion.section
      id="contact"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
    >
      <h2>Get In Touch</h2>

      <div className="contact-container">
        {/* Left Side: Info */}
        <motion.div 
          className="contact-info-wrapper"
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <div className="contact-info">
            <p><FiMail /> harshaadapa23@gmail.com</p>
            <p><FiPhone /> +91 9515445632</p>
            <p><FiMapPin /> Andhra Pradesh, India</p>
          </div>
          
          <p style={{ color: "var(--text-muted)", marginTop: "30px", lineHeight: 1.8 }}>
            Whether you have a question, a project idea, or just want to say hi, 
            my inbox is always open. I'll try my best to get back to you!
          </p>
        </motion.div>

        {/* Right Side: Form */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <input
                type="text"
                name="name"
                placeholder="Your Name"
                className="form-input"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>
            
            <div className="form-group">
              <input
                type="email"
                name="email"
                placeholder="Your Email"
                className="form-input"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>
            
            <div className="form-group">
              <textarea
                name="message"
                placeholder="Your Message..."
                className="form-textarea"
                value={formData.message}
                onChange={handleChange}
                required
              ></textarea>
            </div>

            <button type="submit" className="btn primary" style={{ width: "100%", justifyContent: "center" }}>
              <FiSend /> Send Message
            </button>

            {status && <p style={{ color: "#22d3ee", marginTop: "16px", textAlign: "center" }}>{status}</p>}
          </form>
        </motion.div>
      </div>
    </motion.section>
  );
}