import { profileData } from "../data/profile";
import { skillsCategories } from "../data/skills";
import { experienceData } from "../data/experience";
import { projectsData } from "../data/projects";
import { educationTimeline } from "../data/education";
import { hackathonWins, certificationsData } from "../data/achievements";

/**
 * Grounded local RAG-style knowledge retriever for Client & Reviewer Q&A.
 * Every fact returned is sourced directly from Harsha's verified resume data.
 */

const knowledgeDocs = [
  {
    id: "intro",
    keywords: ["who", "about", "introduce", "intro", "yourself", "summary", "profile", "harsha", "overview", "background"],
    source: "Summary • Profile",
    sectionHref: "#about",
    answer: () =>
      `I'm **${profileData.fullName}** (${profileData.headline}), based in **${profileData.location}**.\n\n` +
      `${profileData.summary}\n\n` +
      `• **Academic Standing:** 9.36 CGPA in B.Tech CSE (Data Science) at ANITS\n` +
      `• **Experience:** 3 Internships (Gnan Tech Hub, GenZ EducateWing, iStudio)\n` +
      `• **Competitive Track:** 4× Hackathon/Coding Winner & 550+ DSA problems solved (450+ LeetCode, 100+ HackerRank).`,
    followUps: [
      "Tell me about his internships",
      "Explain his Agentic AI projects",
      "Why should we hire Harsha?",
    ],
  },
  {
    id: "hire-fit",
    keywords: ["hire", "why", "recruiter", "fit", "strength", "candidate", "strengths", "role", "job", "intern", "interview", "stand out"],
    source: "Recruiter Pitch • Verified Track Record",
    sectionHref: "#experience",
    answer: () =>
      `Here is why **Harsha** is a strong fit for **AI Engineer**, **Software Developer**, or **Full-Stack** roles:\n\n` +
      `1. **Real Startup & Internship Delivery:** Currently Software Developer Intern at **Gnan Tech Hub** (on-site startup), previously Full Stack Intern at **GenZ EducateWing** (React, Django, MySQL) and Data Analytics Intern at **iStudio**.\n` +
      `2. **Modern Agentic AI Depth:** Built multi-agent architectures (*Room of Non-Living Things* & *Voice-of-Store Engine*) using LangChain, LangGraph, tool calling, RAG, and inter-agent orchestration.\n` +
      `3. **Strong CS & Systems Core:** **450+ LeetCode + 100+ HackerRank** problems solved, **9.36 CGPA**, and familiarity with **HLD/LLD, Redis, Apache Kafka, PostgreSQL, Docker, and FastAPI**.\n` +
      `4. **Proven Execution Under Pressure:** 4× Winner including *TalentAP Mega Hackathon 2026* and *Hack Arena 2026 (6-hour hackathon)*.`,
    followUps: [
      "Show his technical stack",
      "Tell me about Gnan Tech Hub",
      "How do I contact Harsha?",
    ],
  },
  {
    id: "experience",
    keywords: ["experience", "internship", "internships", "work", "gnan", "genz", "istudio", "company", "startup", "job"],
    source: "Professional Experience",
    sectionHref: "#experience",
    answer: () =>
      `Harsha has hands-on experience across **3 industry internships**:\n\n` +
      experienceData
        .map(
          (exp) =>
            `• **${exp.role}** @ **${exp.company}** (${exp.duration})\n  ${exp.responsibilities[0]} Tech: ${exp.technologies.join(", ")}.`
        )
        .join("\n\n"),
    followUps: [
      "Explain his Agentic AI projects",
      "What backend & database tools does he know?",
      "What are his hackathon wins?",
    ],
  },
  {
    id: "agentic-projects",
    keywords: ["agent", "agentic", "multi-agent", "room", "non-living", "voice", "store", "retail", "rag", "llm", "langchain", "langgraph"],
    source: "Projects • Agentic AI",
    sectionHref: "#projects",
    answer: () => {
      const room = projectsData.find((p) => p.id === "room-of-non-living-things");
      const vos = projectsData.find((p) => p.id === "voice-of-store-engine");
      return (
        `Harsha's flagship projects focus on **Agentic AI & Multi-Agent Orchestration**:\n\n` +
        `1. **${room.title}**\n   ${room.solution} It models everyday objects as autonomous agents with shared context, task reasoning, and inter-agent communication.\n\n` +
        `2. **${vos.title}**\n   ${vos.solution} Processes multilingual and code-mixed retail feedback through specialized analysis, evidence, severity, and escalation agents.`
      );
    },
    followUps: [
      "What other projects has he built?",
      "What AI & LLM skills does he use?",
      "Explain his system design & backend skills",
    ],
  },
  {
    id: "all-projects",
    keywords: ["project", "projects", "build", "built", "portfolio", "academic", "traffic", "fake news", "earthquake", "blog"],
    source: "Featured Projects",
    sectionHref: "#projects",
    answer: () =>
      `Key projects across **Agentic AI, Full-Stack, and AI/ML**:\n\n` +
      projectsData
        .slice(0, 5)
        .map((p) => `• **${p.title}** (*${p.badge}*) — ${p.solution}`)
        .join("\n\n") +
      `\n\nClick **"Architecture"** on any project card to inspect its data-flow diagram!`,
    followUps: [
      "Deep dive into Voice-of-Store Engine",
      "Tell me about his internships",
      "Does he have live GitHub links?",
    ],
  },
  {
    id: "skills",
    keywords: ["skill", "skills", "tech", "stack", "python", "java", "react", "fastapi", "django", "kafka", "redis", "docker", "aws", "system design", "hld", "lld", "database", "sql"],
    source: "Technical Skills Matrix",
    sectionHref: "#skills",
    answer: () =>
      `Harsha's technical stack spans **9 core engineering areas**:\n\n` +
      `• **Languages:** Python, Java, C, C++, JavaScript, TypeScript, SQL\n` +
      `• **AI Engineering & LLMs:** LLMs, RAG, LangChain, LangGraph, Prompt Engineering, Tool Calling, Multi-Agent Systems, Embeddings, Vector DBs\n` +
      `• **ML & DL:** PyTorch, TensorFlow, Scikit-learn, NLP, Pandas, NumPy, Feature Engineering\n` +
      `• **Backend & Frontend:** FastAPI, Flask, Django, Node.js, Express.js, React.js, REST APIs\n` +
      `• **Databases & Distributed:** PostgreSQL, MySQL, MongoDB, Redis, Apache Kafka, Event-Driven Architecture\n` +
      `• **System Design & Cloud:** HLD, LLD, Design Patterns, Microservices, Docker, AWS Fundamentals, Vercel, Render`,
    followUps: [
      "Show his certifications",
      "How strong is his DSA?",
      "Tell me about his internships",
    ],
  },
  {
    id: "achievements",
    keywords: ["achievement", "achievements", "award", "awards", "win", "winner", "hackathon", "hack", "talentap", "arena", "excelerate", "sync", "leetcode", "hackerrank", "dsa", "coding"],
    source: "Achievements • Hackathons & DSA",
    sectionHref: "#achievements",
    answer: () =>
      `Harsha has a verified record of **4 major wins** and **550+ DSA problems solved**:\n\n` +
      hackathonWins.map((w) => `• **${w.title}** — ${w.description}`).join("\n"),
    followUps: [
      "What certifications has he earned?",
      "Tell me about his education & CGPA",
      "How can I contact him?",
    ],
  },
  {
    id: "certifications",
    keywords: ["certificate", "certification", "certifications", "aws", "microsoft", "nptel", "iit", "datacamp", "course"],
    source: "Verified Certifications (9)",
    sectionHref: "#achievements",
    answer: () =>
      `Harsha holds **${certificationsData.length} verified certifications**:\n\n` +
      certificationsData.map((c) => `• **${c.title}**`).join("\n"),
    followUps: [
      "What hackathons has he won?",
      "Show his technical skills",
      "Where is he studying?",
    ],
  },
  {
    id: "education",
    keywords: ["education", "college", "university", "anits", "sasi", "blossoms", "cgpa", "gpa", "degree", "btech", "b.tech", "study", "school", "marks"],
    source: "Education Timeline",
    sectionHref: "#education",
    answer: () =>
      educationTimeline
        .map(
          (ed) =>
            `• **${ed.institution}** (${ed.duration}) — ${ed.degree} | **${ed.scoreLabel}: ${ed.scoreValue}**`
        )
        .join("\n"),
    followUps: [
      "What internships has he done?",
      "Tell me about his hackathon wins",
      "What languages does he speak?",
    ],
  },
  {
    id: "contact",
    keywords: ["contact", "email", "phone", "call", "whatsapp", "reach", "hire", "linkedin", "github", "location", "where", "rajahmundry", "availability", "available"],
    source: "Contact & Direct Links",
    sectionHref: "#contact",
    answer: () =>
      `You can reach **${profileData.fullName}** directly via:\n\n` +
      `• **Email:** ${profileData.email}\n` +
      `• **Phone / WhatsApp:** ${profileData.phone}\n` +
      `• **Location:** ${profileData.location}\n` +
      `• **Languages:** ${profileData.languages.join(", ")}\n` +
      `• **GitHub:** github.com/${profileData.githubUsername}\n\n` +
      `You can also jump directly to the Contact section or download his updated ATS resume!`,
    followUps: [
      "Give me a 30s recruiter summary",
      "What are his top projects?",
    ],
  },
];

export function generateAIResponse(rawQuery) {
  const query = (rawQuery || "").toLowerCase().trim();
  if (!query) {
    return {
      text: "Please ask me anything about Harsha's internships, Agentic AI projects, technical skills, hackathon wins, education, or contact details!",
      source: "Harsha AI Twin",
      sectionHref: "#home",
      followUps: [
        "Summarize Harsha for an AI Engineer role",
        "Tell me about his internships",
        "Explain his Agentic AI projects",
      ],
    };
  }

  // Score each document by keyword overlap + substring matches
  let bestDoc = null;
  let bestScore = 0;

  for (const doc of knowledgeDocs) {
    let score = 0;
    for (const kw of doc.keywords) {
      if (query.includes(kw)) {
        score += kw.length > 4 ? 3 : 2;
      }
    }
    if (score > bestScore) {
      bestScore = score;
      bestDoc = doc;
    }
  }

  // Also search dynamically across specific project titles or skill categories if low score
  if (bestScore === 0) {
    const matchedProject = projectsData.find(
      (p) =>
        query.includes(p.title.toLowerCase().split(" ")[0]) ||
        p.tags.some((t) => query.includes(t.toLowerCase()))
    );
    if (matchedProject) {
      return {
        text: `**${matchedProject.title}** (*${matchedProject.badge}*)\n\n• **Problem:** ${matchedProject.problem}\n• **Solution:** ${matchedProject.solution}\n• **Tech Stack:** ${matchedProject.tags.join(", ")}`,
        source: `Projects • ${matchedProject.category}`,
        sectionHref: "#projects",
        followUps: ["Explain his other projects", "What internships has he done?", "How can I contact him?"],
      };
    }

    const matchedSkillCat = skillsCategories.find((cat) =>
      cat.skills.some((s) => query.includes(s.toLowerCase()))
    );
    if (matchedSkillCat) {
      return {
        text: `Yes! That's part of Harsha's **${matchedSkillCat.title}** stack:\n\n${matchedSkillCat.skills.join(" • ")}\n\n${matchedSkillCat.description}`,
        source: `Skills • ${matchedSkillCat.title}`,
        sectionHref: "#skills",
        followUps: ["Where has he applied these skills?", "Show his Agentic AI projects", "Why hire Harsha?"],
      };
    }
  }

  if (bestDoc) {
    return {
      text: bestDoc.answer(),
      source: bestDoc.source,
      sectionHref: bestDoc.sectionHref,
      followUps: bestDoc.followUps,
    };
  }

  // Friendly grounded fallback
  return {
    text:
      `I answer questions strictly based on **${profileData.fullName}'s** verified resume and portfolio.\n\n` +
      `Try asking about his **3 internships** (Gnan Tech Hub, GenZ EducateWing, iStudio), **Agentic AI projects** (*Room of Non-Living Things*, *Voice-of-Store Engine*), **9.36 CGPA at ANITS**, **550+ DSA problems**, **4 hackathon wins**, or **contact information**!`,
    source: "Verified Resume Knowledge Base",
    sectionHref: "#about",
    followUps: [
      "Summarize Harsha for an AI Engineer role",
      "Tell me about his internships",
      "Explain his Agentic AI projects",
      "What are his hackathon wins?",
    ],
  };
}
