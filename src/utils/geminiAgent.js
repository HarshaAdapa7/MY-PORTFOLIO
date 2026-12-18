import { GoogleGenAI, Type } from "@google/genai";
import { buildAgentSystemInstruction } from "./portfolioContext";
import { projectsData } from "../data/projects";
import { profileData } from "../data/profile";

export const DEFAULT_GEMINI_MODEL = "gemini-2.5-flash";

const STORAGE_KEY_API = "harsha_gemini_api_key";
const STORAGE_KEY_PROXY = "harsha_gemini_proxy_url";
const STORAGE_KEY_MODEL = "harsha_gemini_model";

export function getAgentConnectionConfig() {
  const envKey = (import.meta.env.VITE_GEMINI_API_KEY || "").trim();
  const envProxy = (import.meta.env.VITE_GEMINI_PROXY_URL || "").trim();
  const storedKey =
    typeof window !== "undefined" ? (localStorage.getItem(STORAGE_KEY_API) || "").trim() : "";
  const storedProxy =
    typeof window !== "undefined" ? (localStorage.getItem(STORAGE_KEY_PROXY) || "").trim() : "";
  const storedModel =
    typeof window !== "undefined" ? (localStorage.getItem(STORAGE_KEY_MODEL) || "").trim() : "";

  const apiKey = storedKey || envKey;
  const proxyUrl = storedProxy || envProxy;
  const model = storedModel || DEFAULT_GEMINI_MODEL;

  return {
    apiKey,
    proxyUrl,
    model,
    mode: proxyUrl ? "proxy" : apiKey ? "sdk" : "local-fallback",
    hasEnvKey: Boolean(envKey),
    hasEnvProxy: Boolean(envProxy),
  };
}

export function saveAgentConnectionConfig({ apiKey, proxyUrl, model }) {
  if (typeof window === "undefined") return;
  if (apiKey !== undefined) {
    if (apiKey.trim()) localStorage.setItem(STORAGE_KEY_API, apiKey.trim());
    else localStorage.removeItem(STORAGE_KEY_API);
  }
  if (proxyUrl !== undefined) {
    if (proxyUrl.trim()) localStorage.setItem(STORAGE_KEY_PROXY, proxyUrl.trim());
    else localStorage.removeItem(STORAGE_KEY_PROXY);
  }
  if (model !== undefined && model.trim()) {
    localStorage.setItem(STORAGE_KEY_MODEL, model.trim());
  }
}

export const PORTFOLIO_TOOL_DECLARATIONS = [
  {
    name: "navigate_to_section",
    description:
      "Scrolls the portfolio website smoothly to a specific section when the user asks to view or jump to it.",
    parameters: {
      type: Type.OBJECT,
      properties: {
        sectionId: {
          type: Type.STRING,
          description:
            "Section HTML id: one of 'home', 'about', 'skills', 'experience', 'projects', 'achievements', 'github', 'education', 'roadmap', 'resume', 'contact'.",
        },
      },
      required: ["sectionId"],
    },
  },
  {
    name: "open_project_architecture",
    description:
      "Opens the detailed System Architecture & Metrics modal on the website for a specific project and returns its full technical metadata.",
    parameters: {
      type: Type.OBJECT,
      properties: {
        projectId: {
          type: Type.STRING,
          description:
            "Project ID: one of 'room-of-non-living-things', 'voice-of-store-engine', 'ai-academic-operations', 'smart-ai-traffic', 'fake-news-detector', 'blogging-platform', 'earthquake-analytics'.",
        },
      },
      required: ["projectId"],
    },
  },
  {
    name: "fetch_live_github_repos",
    description:
      "Fetches Harsha Adapa's latest public repositories live from the GitHub API (stars, forks, languages, descriptions, updated dates).",
    parameters: {
      type: Type.OBJECT,
      properties: {},
    },
  },
  {
    name: "trigger_voice_self_intro",
    description:
      "Makes Harsha's profile portrait speak his audio self-introduction aloud on the page.",
    parameters: {
      type: Type.OBJECT,
      properties: {
        mode: {
          type: Type.STRING,
          description: "Intro mode: 'quick' (30s recruiter summary) or 'technical' (deep engineering pitch).",
        },
      },
      required: ["mode"],
    },
  },
  {
    name: "open_ats_resume",
    description:
      "Opens the full printable ATS Resume viewer modal so the user can inspect or save Harsha's resume as PDF.",
    parameters: {
      type: Type.OBJECT,
      properties: {},
    },
  },
];

async function executeToolCall(call, actionHandlers) {
  const { name, args = {} } = call;

  if (name === "navigate_to_section") {
    const id = String(args.sectionId || "home").replace(/^#/, "");
    actionHandlers?.navigateToSection?.(id);
    return {
      status: "ok",
      navigatedTo: `#${id}`,
      note: `Scrolled the website to #${id}.`,
    };
  }

  if (name === "open_project_architecture") {
    const project = projectsData.find((p) => p.id === args.projectId);
    if (!project) {
      return {
        status: "not_found",
        availableIds: projectsData.map((p) => p.id),
      };
    }
    actionHandlers?.openProjectModal?.(project);
    return {
      status: "ok",
      openedProject: project.title,
      problem: project.problem,
      solution: project.solution,
      architecture: project.architecture,
      metrics: project.metrics,
      tags: project.tags,
      github: project.github || null,
      demo: project.demo || null,
    };
  }

  if (name === "fetch_live_github_repos") {
    try {
      const res = await fetch(
        `https://api.github.com/users/${profileData.githubUsername}/repos?sort=updated&per_page=8`
      );
      if (!res.ok) throw new Error(`GitHub HTTP ${res.status}`);
      const repos = await res.json();
      return {
        status: "ok",
        profile: profileData.github,
        repos: repos.map((r) => ({
          name: r.name,
          description: r.description,
          language: r.language,
          stars: r.stargazers_count,
          forks: r.forks_count,
          updated_at: r.updated_at,
          url: r.html_url,
          homepage: r.homepage,
        })),
      };
    } catch (err) {
      return {
        status: "error",
        message: err.message,
        profileUrl: profileData.github,
      };
    }
  }

  if (name === "trigger_voice_self_intro") {
    const mode = args.mode === "technical" ? "technical" : "quick";
    actionHandlers?.triggerVoiceIntro?.(mode);
    return {
      status: "ok",
      startedIntroMode: mode,
    };
  }

  if (name === "open_ats_resume") {
    actionHandlers?.openATSResume?.();
    return {
      status: "ok",
      opened: "ATS Resume Viewer & Print Modal",
    };
  }

  return { status: "unknown_tool", name };
}

/**
 * Stateful Gemini Portfolio Agent Controller.
 */
export class GeminiPortfolioAgent {
  constructor() {
    this.chat = null;
    this.proxyContents = [];
    this.cachedConfigSignature = "";
  }

  resetSession() {
    this.chat = null;
    this.proxyContents = [];
    this.cachedConfigSignature = "";
  }

  async sendMessage(userText, actionHandlers) {
    const cfg = getAgentConnectionConfig();
    if (cfg.mode === "local-fallback") {
      throw new Error("NO_GEMINI_CONFIG");
    }

    const systemInstruction = buildAgentSystemInstruction();
    const signature = `${cfg.mode}|${cfg.apiKey}|${cfg.proxyUrl}|${cfg.model}`;

    if (this.cachedConfigSignature !== signature) {
      this.resetSession();
      this.cachedConfigSignature = signature;
    }

    if (cfg.mode === "proxy") {
      return this.#sendViaProxy(cfg, systemInstruction, userText, actionHandlers);
    }

    return this.#sendViaSDK(cfg, systemInstruction, userText, actionHandlers);
  }

  async #sendViaSDK(cfg, systemInstruction, userText, actionHandlers) {
    const ai = new GoogleGenAI({ apiKey: cfg.apiKey });

    if (!this.chat) {
      this.chat = ai.chats.create({
        model: cfg.model,
        config: {
          systemInstruction,
          tools: [{ functionDeclarations: PORTFOLIO_TOOL_DECLARATIONS }],
        },
      });
    }

    let response = await this.chat.sendMessage({ message: userText });
    const executedTools = [];
    let hops = 0;

    while (response.functionCalls && response.functionCalls.length > 0 && hops < 4) {
      hops += 1;
      const toolParts = [];
      for (const call of response.functionCalls) {
        const toolResult = await executeToolCall(call, actionHandlers);
        executedTools.push({ name: call.name, args: call.args || {} });
        toolParts.push({
          functionResponse: {
            name: call.name,
            response: toolResult,
          },
        });
      }
      response = await this.chat.sendMessage({ message: toolParts });
    }

    return {
      text: response.text || "I completed that action for you.",
      executedTools,
      modelUsed: cfg.model,
      mode: "sdk",
    };
  }

  async #sendViaProxy(cfg, systemInstruction, userText, actionHandlers) {
    this.proxyContents.push({
      role: "user",
      parts: [{ text: userText }],
    });

    const executedTools = [];
    let hops = 0;

    while (hops < 4) {
      hops += 1;
      const res = await fetch(cfg.proxyUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: cfg.model,
          systemInstruction,
          contents: this.proxyContents,
          tools: [{ functionDeclarations: PORTFOLIO_TOOL_DECLARATIONS }],
        }),
      });

      const data = await res.json();
      if (!res.ok || data.error) {
        throw new Error(data.error?.message || data.error || `Proxy HTTP ${res.status}`);
      }

      const candidateContent = data.candidates?.[0]?.content;
      if (!candidateContent?.parts) {
        throw new Error("Empty response from Gemini proxy.");
      }

      this.proxyContents.push(candidateContent);

      const functionCalls = candidateContent.parts
        .filter((p) => p.functionCall)
        .map((p) => p.functionCall);

      if (functionCalls.length === 0) {
        const text = candidateContent.parts
          .filter((p) => p.text)
          .map((p) => p.text)
          .join("\n");
        return {
          text: text || "Done!",
          executedTools,
          modelUsed: cfg.model,
          mode: "proxy",
        };
      }

      const responseParts = [];
      for (const call of functionCalls) {
        const toolResult = await executeToolCall(call, actionHandlers);
        executedTools.push({ name: call.name, args: call.args || {} });
        responseParts.push({
          functionResponse: {
            name: call.name,
            response: toolResult,
          },
        });
      }

      this.proxyContents.push({
        role: "user",
        parts: responseParts,
      });
    }

    return {
      text: "Completed the requested actions on the portfolio.",
      executedTools,
      modelUsed: cfg.model,
      mode: "proxy",
    };
  }
}
