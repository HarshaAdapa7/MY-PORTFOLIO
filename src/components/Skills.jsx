import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { skillsCategories } from "../data/skills";
import { FiZap, FiSearch, FiLayers } from "react-icons/fi";

const GROUPS = ["All", "AI & Agents", "Full-Stack & Systems", "Core CS", "Cloud & Data"];

export default function Skills() {
  const [activeGroup, setActiveGroup] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredCategories = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    return skillsCategories
      .filter((cat) => activeGroup === "All" || cat.group === activeGroup)
      .map((cat) => {
        if (!q) return cat;
        const catMatches = cat.title.toLowerCase().includes(q) || cat.description.toLowerCase().includes(q);
        const matchedSkills = cat.skills.filter((s) => s.toLowerCase().includes(q));
        if (catMatches) return cat;
        if (matchedSkills.length > 0) return { ...cat, skills: matchedSkills };
        return null;
      })
      .filter(Boolean);
  }, [activeGroup, searchQuery]);

  return (
    <section id="skills" className="skills-section">
      <div className="section-header center">
        <span className="section-subtitle">
          <FiZap /> Technical Stack
        </span>
        <h2 className="section-title">Skills & Architecture Matrix</h2>
        <p className="section-description">
          Comprehensive technical capabilities across AI Engineering, Multi-Agent Systems, Full-Stack APIs, Distributed Infrastructure, and System Design.
        </p>
      </div>

      {/* CONTROLS: GROUP FILTER + INSTANT SKILL SEARCH */}
      <div className="skills-controls-bar">
        <div className="skills-filter-tabs">
          {GROUPS.map((group) => (
            <button
              key={group}
              className={`filter-tab-btn ${activeGroup === group ? "active" : ""}`}
              onClick={() => setActiveGroup(group)}
            >
              {group}
            </button>
          ))}
        </div>

        <div className="skills-search-box glass-card">
          <FiSearch className="search-icon" />
          <input
            type="text"
            placeholder="Filter skills (e.g. LangGraph, Kafka, FastAPI, HLD)..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            aria-label="Filter technical skills"
          />
        </div>
      </div>

      {/* BENTO SKILLS GRID */}
      {filteredCategories.length === 0 ? (
        <div className="glass-card empty-skills-msg">
          No skills matched "{searchQuery}". Try clearing the filter.
        </div>
      ) : (
        <div className="skills-bento-grid">
          {filteredCategories.map((cat, idx) => (
            <motion.div
              key={cat.id}
              className="glass-card skill-bento-card"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: idx * 0.04 }}
            >
              <div className="skill-bento-header">
                <div>
                  <span className="skill-group-tag" style={{ color: cat.accent }}>
                    <FiLayers /> {cat.group}
                  </span>
                  <h3>{cat.title}</h3>
                </div>
                <span className="skill-count-pill">{cat.skills.length}</span>
              </div>

              <p className="skill-bento-desc">{cat.description}</p>

              <div className="skill-chips-wrap">
                {cat.skills.map((skill) => (
                  <span
                    key={skill}
                    className="skill-bento-chip"
                    style={{ borderColor: `${cat.accent}35` }}
                  >
                    <span className="chip-dot" style={{ background: cat.accent }}></span>
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </section>
  );
}
