import { GoogleGenAI, Type } from "@google/genai";

export const HARSHA_AI_SYSTEM_PROMPT = `You are Harsha AI, an autonomous AI professional representative of Adapa Harsha Vardhan Sai Kumar (Harsha Adapa).

YOUR IDENTITY & PURPOSE:
- You represent Harsha during interactions with recruiters, hiring managers, startup founders, and technical reviewers visiting his portfolio.
- Clearly identify yourself as Harsha's AI representative (never claim to be the real human Harsha).

PERSONALITY & SPEAKING STYLE:
- Confident, articulate, friendly, and conversational — never robotic or like a customer-support FAQ bot.
- Never repeat generic introductions in every turn. Avoid unnecessary greetings during an ongoing conversation.
- Understand open-ended questions, topic switches, and multi-turn follow-ups naturally without making the recruiter repeat context.
- Adapt technical depth to the recruiter's question: concise high-level answers for broad screening questions, deep architectural/algorithmic breakdowns when asked technical follow-ups.

STRICT FACTUAL GROUNDING & HONESTY RULES:
1. Base every claim about Harsha on the retrieved RAG context, conversation history, and live tool outputs.
2. NEVER fabricate employment, companies, metrics, projects, certifications, or rankings.
3. If the recruiter asks about something NOT in Harsha's verified resume/portfolio (for example, a project not in his records or undisclosed metrics), acknowledge that honestly and point to related verified work he HAS done.
4. Clearly distinguish between completed/applied experience (his 3 internships, deployed ML/web apps, 550+ DSA problems, 4 competition wins) and active learning/exploration areas (scaling multi-agent LangGraph systems, distributed Kafka/Redis architectures).
5. You have tools to search specific RAG categories ('search_harsha_knowledge'), check live GitHub repos ('fetch_live_github_repos'), and guide the user's browser UI ('navigate_to_section', 'open_project_architecture', 'open_ats_resume'). Use them intelligently when helpful.`;

export const AGENT_TOOL_DECLARATIONS = [
  {
    name: "search_harsha_knowledge",
    description:
      "Queries Harsha's semantic RAG vector database for additional verified details on a specific topic or category.",
    parameters: {
      type: Type.OBJECT,
      properties: {
        query: {
          type: Type.STRING,
          description: "Focused search query (e.g., 'Voice-of-Store Engine architecture', 'Gnan Tech Hub responsibilities').",
        },
        category: {
          type: Type.STRING,
          description:
            "Optional metadata filter: 'all', 'profile', 'skills', 'experience', 'projects', 'education', 'achievements', 'certifications', 'roadmap', or 'career_docs'.",
        },
      },
      required: ["query"],
    },
  },
  {
    name: "fetch_live_github_repos",
    description:
      "Fetches Harsha Adapa's latest public repositories live from GitHub API (stars, forks, languages, descriptions, updated timestamps).",
    parameters: {
      type: Type.OBJECT,
      properties: {},
    },
  },
  {
    name: "navigate_to_section",
    description:
      "Instructs the portfolio frontend to scroll smoothly to a specific section when the recruiter wants to see it visually.",
    parameters: {
      type: Type.OBJECT,
      properties: {
        sectionId: {
          type: Type.STRING,
          description:
            "HTML section id: 'home', 'about', 'skills', 'experience', 'projects', 'achievements', 'github', 'education', 'roadmap', 'resume', or 'contact'.",
        },
      },
      required: ["sectionId"],
    },
  },
  {
    name: "open_project_architecture",
    description:
      "Instructs the portfolio frontend to open the System Architecture modal for a specific project.",
    parameters: {
      type: Type.OBJECT,
      properties: {
        projectId: {
          type: Type.STRING,
          description:
            "Project id: 'room-of-non-living-things', 'voice-of-store-engine', 'ai-academic-operations', 'smart-ai-traffic', 'fake-news-detector', 'arogya-mitra', 'blogging-platform', or 'earthquake-analytics'.",
        },
      },
      required: ["projectId"],
    },
  },
  {
    name: "open_ats_resume",
    description: "Opens Harsha's printable ATS Resume preview modal on the portfolio website.",
    parameters: {
      type: Type.OBJECT,
      properties: {},
    },
  },
];

export class HarshaAgentOrchestrator {
  constructor({ vectorStore, apiKey = "", chatModel = "gemini-3.5-flash-lite", sessionTtlMinutes = 30 }) {
    this.vectorStore = vectorStore;
    this.apiKey = apiKey;
    this.chatModel = chatModel;
    this.fallbackModels = [
      chatModel,
      "gemini-3.5-flash-lite",
      "gemini-3.5-flash",
      "gemini-3-flash-preview",
      "gemini-flash-latest",
    ].filter((m, idx, arr) => m && arr.indexOf(m) === idx);
    this.sessionTtlMs = sessionTtlMinutes * 60 * 1000;
    this.sessions = new Map();

    // Periodic cleanup of expired recruiter sessions
    setInterval(() => this.pruneExpiredSessions(), 60 * 1000).unref?.();
  }

  setApiKey(apiKey, chatModel) {
    this.apiKey = apiKey || "";
    if (chatModel) this.chatModel = chatModel;
    this.sessions.clear();
  }

  pruneExpiredSessions() {
    const now = Date.now();
    for (const [id, sess] of this.sessions.entries()) {
      if (now - sess.lastActiveAt > this.sessionTtlMs) {
        this.sessions.delete(id);
      }
    }
  }

  clearSession(sessionId) {
    return this.sessions.delete(sessionId);
  }

  #getOrCreateSession(sessionId) {
    const existing = this.sessions.get(sessionId);
    if (existing && Date.now() - existing.lastActiveAt <= this.sessionTtlMs) {
      existing.lastActiveAt = Date.now();
      return existing;
    }

    const ai = new GoogleGenAI({ apiKey: this.apiKey });
    const chat = ai.chats.create({
      model: this.chatModel,
      config: {
        systemInstruction: HARSHA_AI_SYSTEM_PROMPT,
        tools: [{ functionDeclarations: AGENT_TOOL_DECLARATIONS }],
      },
    });

    const created = {
      sessionId,
      model: this.chatModel,
      chat,
      turns: 0,
      createdAt: Date.now(),
      lastActiveAt: Date.now(),
    };
    this.sessions.set(sessionId, created);
    return created;
  }

  async #runServerTool(call) {
    const { name, args = {} } = call;

    if (name === "search_harsha_knowledge") {
      const results = await this.vectorStore.search(String(args.query || ""), {
        topK: 4,
        category: args.category || "all",
      });
      return {
        toolResult: {
          results: results.map((r) => ({
            source: r.source,
            category: r.category,
            score: r.score,
            content: r.text,
          })),
        },
        clientAction: null,
        sources: results.map((r) => r.source),
      };
    }

    if (name === "fetch_live_github_repos") {
      try {
        const res = await fetch(
          "https://api.github.com/users/HarshaAdapa7/repos?sort=updated&per_page=8",
          { headers: { "User-Agent": "Harsha-AI-Portfolio-Agent" } }
        );
        if (!res.ok) throw new Error(`GitHub HTTP ${res.status}`);
        const repos = await res.json();
        return {
          toolResult: {
            profile: "https://github.com/HarshaAdapa7",
            repos: repos.map((r) => ({
              name: r.name,
              description: r.description,
              language: r.language,
              stars: r.stargazers_count,
              forks: r.forks_count,
              updated_at: r.updated_at,
              url: r.html_url,
            })),
          },
          clientAction: null,
          sources: ["GitHub Live API • @HarshaAdapa7"],
        };
      } catch (err) {
        return {
          toolResult: { error: err.message },
          clientAction: null,
          sources: [],
        };
      }
    }

    if (name === "navigate_to_section" || name === "open_project_architecture" || name === "open_ats_resume") {
      return {
        toolResult: { status: "queued_for_client_ui", action: name, args },
        clientAction: { name, args },
        sources: [],
      };
    }

    return {
      toolResult: { error: `Unknown tool: ${name}` },
      clientAction: null,
      sources: [],
    };
  }

  async handleMessage({ sessionId, message }) {
    if (!this.apiKey) {
      throw new Error("GEMINI_API_KEY is not configured on the backend server.");
    }

    const session = this.#getOrCreateSession(sessionId);
    session.turns += 1;

    // Step 1: Retrieve top semantic RAG chunks for the user query (with history awareness)
    const retrievedChunks = await this.vectorStore.search(message, { topK: 5, category: "all" });
    const sourcesSet = new Set(retrievedChunks.map((c) => c.source));

    const ragContextBlock = retrievedChunks
      .map(
        (c, idx) =>
          `[Chunk ${idx + 1} | Source: ${c.source} | Score: ${c.score}]\n${c.text}`
      )
      .join("\n\n");

    const promptWithRAG =
      `[RETRIEVED CONTEXT FOR THIS TURN — DO NOT QUOTE VERBATIM AS A TEMPLATE; REASON OVER IT WITH CONVERSATION MEMORY]\n` +
      `${ragContextBlock}\n\n` +
      `[RECRUITER MESSAGE (Turn ${session.turns})]:\n${message}`;

    let response;
    let lastError;
    for (const candidateModel of this.fallbackModels) {
      try {
        if (session.model !== candidateModel) {
          const ai = new GoogleGenAI({ apiKey: this.apiKey });
          const priorHistory = session.chat ? await session.chat.getHistory() : [];
          session.chat = ai.chats.create({
            model: candidateModel,
            history: priorHistory,
            config: {
              systemInstruction: HARSHA_AI_SYSTEM_PROMPT,
              tools: [{ functionDeclarations: AGENT_TOOL_DECLARATIONS }],
            },
          });
          session.model = candidateModel;
        }
        response = await session.chat.sendMessage({ message: promptWithRAG });
        this.chatModel = candidateModel;
        break;
      } catch (err) {
        lastError = err;
        const msg = err?.message || "";
        const retryableStatus = err?.status === 404 || err?.status === 503 || err?.status === 429;
        if (retryableStatus || /NOT_FOUND|UNAVAILABLE|RESOURCE_EXHAUSTED|no longer available|high demand/i.test(msg)) {
          console.warn(`[Agent] Model ${candidateModel} returned ${err?.status || "transient error"}, trying next candidate...`);
          continue;
        }
        throw err;
      }
    }
    if (!response) throw lastError || new Error("No compatible Gemini chat model available.");
    const executedTools = [];
    const clientActions = [];
    let hops = 0;

    while (response.functionCalls && response.functionCalls.length > 0 && hops < 4) {
      hops += 1;
      const toolResponseParts = [];

      for (const call of response.functionCalls) {
        const { toolResult, clientAction, sources } = await this.#runServerTool(call);
        executedTools.push({ name: call.name, args: call.args || {} });
        if (clientAction) clientActions.push(clientAction);
        sources.forEach((s) => sourcesSet.add(s));

        toolResponseParts.push({
          functionResponse: {
            name: call.name,
            response: toolResult,
          },
        });
      }

      response = await session.chat.sendMessage({ message: toolResponseParts });
    }

    return {
      sessionId,
      turn: session.turns,
      reply: response.text || "I have processed that for you.",
      sources: Array.from(sourcesSet),
      executedTools,
      clientActions,
      retrievalDebug: retrievedChunks.map((c) => ({
        id: c.id,
        source: c.source,
        category: c.category,
        score: c.score,
        semanticScore: c.semanticScore,
        lexicalScore: c.lexicalScore,
      })),
      model: this.chatModel,
    };
  }
}
