import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { FiGithub, FiStar, FiGitBranch, FiClock, FiExternalLink, FiCode, FiRefreshCw } from "react-icons/fi";

export default function GithubRepos() {
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchRepos = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch("https://api.github.com/users/HarshaAdapa7/repos?sort=updated&per_page=6");
      if (!response.ok) {
        throw new Error("Failed to fetch repositories from GitHub");
      }
      const data = await response.json();
      setRepos(data);
    } catch (err) {
      console.error(err);
      setError("Unable to load live GitHub repositories currently.");
      // Fallback static repository list
      setRepos([
        {
          id: 1,
          name: "NEWS-DETECTION-FAKE-REAL-",
          description: "Fake News Detection System using NLP, TF-IDF, SVM and Streamlit UI.",
          stargazers_count: 5,
          forks_count: 2,
          language: "Python",
          updated_at: "2024-03-15T00:00:00Z",
          html_url: "https://github.com/HarshaAdapa7/NEWS-DETECTION-FAKE-REAL-"
        },
        {
          id: 2,
          name: "Trafic-Management-System-",
          description: "AI-powered real-time traffic monitoring dashboard with queue-based simulation.",
          stargazers_count: 4,
          forks_count: 1,
          language: "Python",
          updated_at: "2024-04-10T00:00:00Z",
          html_url: "https://github.com/HarshaAdapa7/Trafic-Management-System-"
        },
        {
          id: 3,
          name: "Blogging-Platform",
          description: "A premium social blogging ecosystem featuring real-time viewer counts and AI voice dictation.",
          stargazers_count: 3,
          forks_count: 1,
          language: "JavaScript",
          updated_at: "2024-04-02T00:00:00Z",
          html_url: "https://github.com/HarshaAdapa7/Blogging-Platform"
        },
        {
          id: 4,
          name: "Earth-Quake-Analysis",
          description: "Power BI dashboards visualizing global earthquake trends, magnitude, and geography.",
          stargazers_count: 2,
          forks_count: 0,
          language: "DAX / PowerBI",
          updated_at: "2024-02-18T00:00:00Z",
          html_url: "https://github.com/HarshaAdapa7/Earth-Quake-Analysis"
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRepos();
  }, []);

  const formatDate = (isoString) => {
    if (!isoString) return "";
    const date = new Date(isoString);
    return date.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
  };

  return (
    <section id="github" className="github-section">
      <div className="section-header center">
        <span className="section-subtitle"><FiGithub /> Open Source Activity</span>
        <h2 className="section-title">Live GitHub Repositories</h2>
        <p className="section-description">
          Automatically fetched open source repositories showcasing code commits, stars, languages, and activity.
        </p>
      </div>

      {loading ? (
        <div className="loading-spinner-container">
          <div className="spinner"></div>
          <p>Fetching repositories from GitHub API...</p>
        </div>
      ) : (
        <>
          <div className="github-grid">
            {repos.map((repo, idx) => (
              <motion.div
                key={repo.id || idx}
                className="glass-card repo-card"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
              >
                <div className="repo-card-header">
                  <div className="repo-title">
                    <FiCode className="repo-code-icon" />
                    <a href={repo.html_url} target="_blank" rel="noopener noreferrer">
                      {repo.name}
                    </a>
                  </div>
                  <a
                    href={repo.html_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="repo-external-link"
                    title="Open on GitHub"
                  >
                    <FiExternalLink />
                  </a>
                </div>

                <p className="repo-description">
                  {repo.description || "Open source repository for software engineering and AI experiments."}
                </p>

                <div className="repo-card-footer">
                  <div className="repo-stats">
                    {repo.language && (
                      <span className="repo-lang">
                        <span className="lang-dot"></span> {repo.language}
                      </span>
                    )}
                    <span className="repo-stat">
                      <FiStar /> {repo.stargazers_count || 0}
                    </span>
                    <span className="repo-stat">
                      <FiGitBranch /> {repo.forks_count || 0}
                    </span>
                  </div>

                  <span className="repo-updated">
                    <FiClock /> {formatDate(repo.updated_at)}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="github-footer-action center">
            <a
              className="btn btn-secondary glass-btn"
              href="https://github.com/HarshaAdapa7"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FiGithub /> View Full GitHub Profile (@HarshaAdapa7)
            </a>
          </div>
        </>
      )}
    </section>
  );
}
