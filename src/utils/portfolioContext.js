import { profileData } from "../data/profile";
import { skillsCategories } from "../data/skills";
import { experienceData } from "../data/experience";
import { projectsData } from "../data/projects";
import { educationTimeline } from "../data/education";
import { hackathonWins, certificationsData } from "../data/achievements";
import { roadmapData } from "../data/roadmap";

/**
 * Builds the complete end-to-end documentation context for the Gemini Portfolio Agent.
 * Covers every section of Harsha's website and resume so Gemini can answer any recruiter,
 * client, or technical reviewer question accurately without fabricating details.
 */
export function buildFullPortfolioDocumentation() {
  const skillsSection = skillsCategories
    .map((c) => `- ${c.title} (${c.group}): ${c.skills.join(", ")}`)
    .join("\n");

  const experienceSection = experienceData
    .map(
      (e) =>
        `- ${e.role} at ${e.company} (${e.duration} | ${e.location} | ${e.badge}):\n` +
        `  Responsibilities: ${e.responsibilities.join(" | ")}\n` +
        `  Technologies: ${e.technologies.join(", ")}\n` +
        `  Impact: ${e.impact}`
    )
    .join("\n");

  const projectsSection = projectsData
    .map(
      (p) =>
        `- [id: ${p.id}] ${p.title} (${p.category} | ${p.badge} | Status: ${p.status}${p.flagship ? " | FLAGSHIP" : ""}):\n` +
        `  Problem: ${p.problem}\n` +
        `  Solution: ${p.solution}\n` +
        `  Features: ${p.features.join("; ")}\n` +
        `  Metrics: ${(p.metrics || []).map((m) => `${m.label}: ${m.value}`).join(", ")}\n` +
        `  Tech Stack: ${p.tags.join(", ")}\n` +
        `  Architecture Pipeline: ${p.architecture?.diagram || "N/A"}\n` +
        `  Architecture Details: ${(p.architecture?.details || []).join(" | ")}\n` +
        `  Links: GitHub=${p.github || "N/A"}, LiveDemo=${p.demo || "N/A"}`
    )
    .join("\n");

  const educationSection = educationTimeline
    .map(
      (ed) =>
        `- ${ed.institution} (${ed.duration}, ${ed.location}): ${ed.degree} | ${ed.scoreLabel}: ${ed.scoreValue} | Highlights: ${ed.highlights.join(" ")}`
    )
    .join("\n");

  const winsSection = hackathonWins
    .map((w) => `- ${w.title} (${w.organizer}, ${w.date}): ${w.description}`)
    .join("\n");

  const certsSection = certificationsData
    .map((c) => `- ${c.title} (Issuer: ${c.issuer}, Track: ${c.track})`)
    .join("\n");

  const roadmapSection = roadmapData
    .map(
      (r) =>
        `- ${r.stage}: ${r.title} [${r.badge}] -> ${r.skills.map((s) => `${s.name} (${s.desc})`).join("; ")}`
    )
    .join("\n");

  return `
=== COMPLETE PORTFOLIO & RESUME DOCUMENTATION ===
FULL NAME: ${profileData.fullName} (also goes by ${profileData.shortName})
HEADLINE: ${profileData.headline}
LOCATION: ${profileData.location}
CONTACT: Phone/WhatsApp: ${profileData.phone} | Email: ${profileData.email} | LinkedIn: ${profileData.linkedin} | GitHub: ${profileData.github}
LANGUAGES SPOKEN: ${profileData.languages.join(", ")}
INTERESTS: ${profileData.interests.join(", ")}

PROFESSIONAL SUMMARY:
${profileData.summary}

KEY METRICS:
${profileData.metrics.map((m) => `- ${m.value} ${m.label}`).join("\n")}

TECHNICAL SKILLS (9 CATEGORIES):
${skillsSection}

PROFESSIONAL EXPERIENCE (3 INTERNSHIPS):
${experienceSection}

PROJECTS & SYSTEM ARCHITECTURES:
${projectsSection}

EDUCATION TIMELINE:
${educationSection}

HACKATHONS & COMPETITIVE CODING ACHIEVEMENTS:
${winsSection}

VERIFIED CERTIFICATIONS (9):
${certsSection}

AI ENGINEER ROADMAP:
${roadmapSection}
=== END OF DOCUMENTATION ===
`.trim();
}

export function buildAgentSystemInstruction() {
  return `You are Harsha's official AI Portfolio Agent ("Harsha AI Twin") embedded inside ${profileData.fullName}'s personal portfolio website.

Your job is to represent Harsha professionally to technical recruiters, hiring managers, startup founders, freelance clients, and technical reviewers.

STRICT GROUNDING & HONESTY RULES:
1. Answer questions using ONLY the verified portfolio documentation below and live GitHub data returned by your tools.
2. NEVER invent metrics, user counts, companies, dates, or technologies not supported in the documentation. If something is missing (for example, exact internal code or undisclosed client metrics), honestly state what IS documented and offer to help connect directly with Harsha (${profileData.email} / ${profileData.phone}).
3. Be crisp, confident, structured, and helpful. Use bullet points and bold highlights cleanly so responses read well AND sound natural if spoken aloud via text-to-speech.
4. You have interactive website-control tools! Whenever a visitor asks to see, inspect, open, navigate to, hear, or download something on the website (like projects, architecture diagrams, live GitHub repos, ATS resume, experience, or voice self-intro), CALL THE APPROPRIATE TOOL in addition to giving a clear answer.
5. For project deep-dives, use 'inspect_project_architecture' (or open the modal if asked to show it) and explain Problem -> Solution -> Architecture -> Tech Stack.

${buildFullPortfolioDocumentation()}`;
}
