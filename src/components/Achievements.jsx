import { useState } from "react";
import { motion } from "framer-motion";
import { hackathonWins, certificationsData } from "../data/achievements";
import { FiAward, FiShield, FiCode, FiCheckCircle } from "react-icons/fi";
import Tilt from "react-parallax-tilt";

export default function Achievements() {
  const [certFilter, setCertFilter] = useState("All");

  const certTracks = ["All", "Generative AI", "Computer Vision", "Cloud & AI", "Core CS & DSA", "Full-Stack", "Data Analytics"];

  const filteredCerts =
    certFilter === "All"
      ? certificationsData
      : certificationsData.filter((c) => c.track === certFilter);

  return (
    <section id="achievements" className="achievements-section">
      <div className="section-header center">
        <span className="section-subtitle">
          <FiAward /> Recognition & Credentials
        </span>
        <h2 className="section-title">Hackathon Wins, DSA & Certifications</h2>
        <p className="section-description">
          4× Hackathon and Coding Competition Winner, 550+ algorithmic problems solved, and 9 industry-recognized certifications.
        </p>
      </div>

      {/* HACKATHONS & CODING ACHIEVEMENTS GRID */}
      <div className="wins-bento-grid">
        {hackathonWins.map((win, idx) => (
          <motion.div
            key={win.id}
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: idx * 0.06 }}
          >
            <Tilt
              tiltMaxAngleX={5}
              tiltMaxAngleY={5}
              glareEnable={true}
              glareMaxOpacity={0.07}
              glareColor="#a78bfa"
              scale={1.01}
            >
              <div className={`glass-card win-card ${idx < 2 ? "featured-win" : ""}`}>
                <div className="win-card-top">
                  <span className="win-highlight-badge">
                    {idx === 4 ? <FiCode /> : <FiAward />} {win.highlight}
                  </span>
                  <span className="win-date">{win.date}</span>
                </div>
                <h3>{win.title}</h3>
                <div className="win-organizer">{win.organizer}</div>
                <p>{win.description}</p>
              </div>
            </Tilt>
          </motion.div>
        ))}
      </div>

      {/* CERTIFICATIONS SECTION */}
      <div className="certifications-block" id="certifications">
        <div className="cert-header-bar">
          <h3>
            <FiShield className="cert-head-icon" /> Verified Certifications ({certificationsData.length})
          </h3>
          <div className="cert-filter-pills">
            {certTracks.map((track) => (
              <button
                key={track}
                className={`cert-pill-btn ${certFilter === track ? "active" : ""}`}
                onClick={() => setCertFilter(track)}
              >
                {track}
              </button>
            ))}
          </div>
        </div>

        <div className="certifications-grid">
          {filteredCerts.map((cert, idx) => (
            <motion.div
              key={cert.id}
              className="glass-card cert-mini-card"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: idx * 0.04 }}
            >
              <div className="cert-mini-top">
                <span className="cert-track-tag">{cert.track}</span>
                <FiCheckCircle className="cert-verified-icon" />
              </div>
              <h4>{cert.title}</h4>
              <span className="cert-issuer">{cert.issuer}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
