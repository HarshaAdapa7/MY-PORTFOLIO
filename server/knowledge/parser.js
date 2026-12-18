import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, "../..");
const DOCS_DIR = path.join(__dirname, "docs");

function cleanText(text) {
  return String(text || "")
    .replace(/\r\n/g, "\n")
    .replace(/[ \t]+/g, " ")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

/**
 * Splits long markdown sections into overlapping semantic chunks so vector retrieval
 * returns focused context instead of dumping entire files.
 */
function chunkMarkdown(markdownText, baseMeta) {
  const sections = cleanText(markdownText).split(/\n(?=##\s+)/g);
  const chunks = [];

  sections.forEach((section, idx) => {
    const lines = section.split("\n");
    const headingMatch = lines[0]?.match(/^#+\s+(.*)$/);
    const heading = headingMatch ? headingMatch[1].trim() : baseMeta.title;
    const body = headingMatch ? lines.slice(1).join("\n").trim() : section.trim();
    if (!body) return;

    // Split overly long sections (~900 chars) with overlap
    const maxLen = 900;
    if (body.length <= maxLen) {
      chunks.push({
        id: `${baseMeta.idPrefix}-${idx}`,
        category: baseMeta.category,
        source: `${baseMeta.source} • ${heading}`,
        title: heading,
        tags: baseMeta.tags || [],
        text: `${heading}\n${body}`,
        updatedAt: baseMeta.updatedAt,
      });
    } else {
      const paragraphs = body.split(/\n\n+/);
      let buffer = "";
      let part = 0;
      for (const para of paragraphs) {
        if ((buffer + "\n\n" + para).length > maxLen && buffer) {
          chunks.push({
            id: `${baseMeta.idPrefix}-${idx}-p${part}`,
            category: baseMeta.category,
            source: `${baseMeta.source} • ${heading}`,
            title: heading,
            tags: baseMeta.tags || [],
            text: `${heading}\n${buffer.trim()}`,
            updatedAt: baseMeta.updatedAt,
          });
          part += 1;
          buffer = para;
        } else {
          buffer = buffer ? `${buffer}\n\n${para}` : para;
        }
      }
      if (buffer.trim()) {
        chunks.push({
          id: `${baseMeta.idPrefix}-${idx}-p${part}`,
          category: baseMeta.category,
          source: `${baseMeta.source} • ${heading}`,
          title: heading,
          tags: baseMeta.tags || [],
          text: `${heading}\n${buffer.trim()}`,
          updatedAt: baseMeta.updatedAt,
        });
      }
    }
  });

  return chunks;
}

/**
 * Dynamically imports frontend data modules and parses markdown docs so RAG can be
 * re-indexed at runtime without rebuilding the frontend bundle.
 */
export async function parseAllKnowledgeChunks() {
  const now = new Date().toISOString();
  const dataDir = path.join(ROOT_DIR, "src", "data");

  const cacheBust = `?t=${Date.now()}`;
  const [
    { profileData },
    { skillsCategories },
    { experienceData },
    { projectsData },
    { educationTimeline },
    { hackathonWins, certificationsData },
    { roadmapData },
  ] = await Promise.all([
    import(pathToFileURL(path.join(dataDir, "profile.js")).href + cacheBust),
    import(pathToFileURL(path.join(dataDir, "skills.js")).href + cacheBust),
    import(pathToFileURL(path.join(dataDir, "experience.js")).href + cacheBust),
    import(pathToFileURL(path.join(dataDir, "projects.js")).href + cacheBust),
    import(pathToFileURL(path.join(dataDir, "education.js")).href + cacheBust),
    import(pathToFileURL(path.join(dataDir, "achievements.js")).href + cacheBust),
    import(pathToFileURL(path.join(dataDir, "roadmap.js")).href + cacheBust),
  ]);

  const chunks = [];

  // 1. Profile & Summary Chunk
  chunks.push({
    id: "profile-overview",
    category: "profile",
    source: "Resume • Profile & Contact",
    title: `${profileData.fullName} — Overview`,
    tags: ["profile", "summary", "contact", "location", "languages", "interests"],
    text: cleanText(
      `Name: ${profileData.fullName} (${profileData.shortName}).\n` +
        `Headline: ${profileData.headline}.\n` +
        `Location: ${profileData.location}. Email: ${profileData.email}. Phone/WhatsApp: ${profileData.phone}.\n` +
        `GitHub: ${profileData.github}. LinkedIn: ${profileData.linkedin}.\n` +
        `Summary: ${profileData.summary}\n` +
        `Key Metrics: ${profileData.metrics.map((m) => `${m.value} ${m.label}`).join(", ")}.\n` +
        `Languages: ${profileData.languages.join(", ")}. Interests: ${profileData.interests.join(", ")}.`
    ),
    updatedAt: now,
  });

  // 2. Skills Chunks (one semantic chunk per skill category)
  skillsCategories.forEach((cat) => {
    chunks.push({
      id: `skill-${cat.id}`,
      category: "skills",
      source: `Technical Skills • ${cat.title}`,
      title: cat.title,
      tags: [cat.group, ...cat.skills],
      text: cleanText(
        `Skill Category: ${cat.title} (Group: ${cat.group}).\n` +
          `Focus: ${cat.description}\n` +
          `Skills: ${cat.skills.join(", ")}.`
      ),
      updatedAt: now,
    });
  });

  // 3. Experience Chunks (one semantic chunk per internship)
  experienceData.forEach((exp) => {
    chunks.push({
      id: `exp-${exp.id}`,
      category: "experience",
      source: `Experience • ${exp.company}`,
      title: `${exp.role} at ${exp.company}`,
      tags: [exp.company, exp.role, exp.duration, ...exp.technologies],
      text: cleanText(
        `Professional Internship: ${exp.role} at ${exp.company} (${exp.duration}, ${exp.location}, ${exp.badge}).\n` +
          `Responsibilities: ${exp.responsibilities.join(" ")}\n` +
          `Technologies Used: ${exp.technologies.join(", ")}.\n` +
          `Impact: ${exp.impact}`
      ),
      updatedAt: now,
    });
  });

  // 4. Project Chunks (overview + architecture chunk per project for granular RAG retrieval)
  projectsData.forEach((proj) => {
    chunks.push({
      id: `project-overview-${proj.id}`,
      category: "projects",
      source: `Projects • ${proj.title}`,
      title: proj.title,
      tags: [proj.id, proj.category, proj.badge, ...proj.tags],
      text: cleanText(
        `Project: ${proj.title} (ID: ${proj.id}, Category: ${proj.category}, Status: ${proj.status}).\n` +
          `Problem Statement: ${proj.problem}\n` +
          `Solution: ${proj.solution}\n` +
          `Key Features: ${proj.features.join("; ")}.\n` +
          `Technologies: ${proj.tags.join(", ")}.\n` +
          `Metrics: ${(proj.metrics || []).map((m) => `${m.label}: ${m.value}`).join(", ")}.\n` +
          `Links: GitHub=${proj.github || "N/A"}, Demo=${proj.demo || "N/A"}.`
      ),
      updatedAt: now,
    });

    if (proj.architecture) {
      chunks.push({
        id: `project-arch-${proj.id}`,
        category: "projects",
        source: `Project Architecture • ${proj.title}`,
        title: `${proj.title} — System Architecture`,
        tags: [proj.id, "architecture", "system design", ...proj.tags],
        text: cleanText(
          `Architecture for ${proj.title} (ID: ${proj.id}):\n` +
            `Data Flow Pipeline: ${proj.architecture.diagram}\n` +
            `Technical Decisions & Details: ${(proj.architecture.details || []).join(" ")}`
        ),
        updatedAt: now,
      });
    }
  });

  // 5. Education Chunks
  educationTimeline.forEach((ed) => {
    chunks.push({
      id: `edu-${ed.id}`,
      category: "education",
      source: `Education • ${ed.institution}`,
      title: `${ed.degree} — ${ed.institution}`,
      tags: [ed.institution, ed.degree, ed.duration, ed.scoreValue],
      text: cleanText(
        `Education: ${ed.degree} at ${ed.institution} (${ed.duration}, ${ed.location}).\n` +
          `${ed.scoreLabel}: ${ed.scoreValue}.\n` +
          `Highlights: ${ed.highlights.join(" ")}`
      ),
      updatedAt: now,
    });
  });

  // 6. Achievements & Certifications Chunks
  chunks.push({
    id: "achievements-wins",
    category: "achievements",
    source: "Achievements • Hackathons & Coding",
    title: "Hackathon Wins & Competitive Coding Milestones",
    tags: ["hackathons", "awards", "leetcode", "hackerrank", "dsa", "talentap", "hack arena"],
    text: cleanText(
      `Hackathon & Coding Achievements:\n` +
        hackathonWins
          .map((w) => `- ${w.title} (${w.organizer}, ${w.date}): ${w.description}`)
          .join("\n")
    ),
    updatedAt: now,
  });

  chunks.push({
    id: "certifications-all",
    category: "certifications",
    source: "Certifications • Verified Credentials",
    title: "Verified Industry & Academic Certifications",
    tags: certificationsData.map((c) => c.issuer).concat(["AWS", "Microsoft", "NPTEL", "DataCamp"]),
    text: cleanText(
      `Verified Certifications (${certificationsData.length}):\n` +
        certificationsData
          .map((c) => `- ${c.title} (Issuer: ${c.issuer}, Track: ${c.track})`)
          .join("\n")
    ),
    updatedAt: now,
  });

  // 7. Roadmap Chunks
  roadmapData.forEach((stage, idx) => {
    chunks.push({
      id: `roadmap-${idx}`,
      category: "roadmap",
      source: `Roadmap • ${stage.stage}`,
      title: `${stage.stage}: ${stage.title}`,
      tags: [stage.stage, stage.badge, ...stage.skills.map((s) => s.name)],
      text: cleanText(
        `AI Engineer Roadmap Stage (${stage.stage} — ${stage.badge}): ${stage.title}.\n` +
          (stage.progression ? `Track Sequence: ${stage.progression.join(" -> ")}.\n` : "") +
          `Focus Areas: ${stage.skills.map((s) => `${s.name}: ${s.desc}`).join(" | ")}`
      ),
      updatedAt: now,
    });
  });

  // 8. Markdown Docs in server/knowledge/docs/ (updatable without frontend rebuild)
  if (fs.existsSync(DOCS_DIR)) {
    const files = fs.readdirSync(DOCS_DIR).filter((f) => f.endsWith(".md"));
    for (const file of files) {
      const content = fs.readFileSync(path.join(DOCS_DIR, file), "utf8");
      const docChunks = chunkMarkdown(content, {
        idPrefix: `doc-${file.replace(/\.md$/, "")}`,
        category: "career_docs",
        source: `Knowledge Doc • ${file}`,
        title: file,
        tags: ["goals", "clarifications", "faq", "career"],
        updatedAt: now,
      });
      chunks.push(...docChunks);
    }
  }

  return chunks;
}
