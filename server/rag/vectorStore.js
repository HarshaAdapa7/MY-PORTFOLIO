import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { fileURLToPath } from "node:url";
import { GoogleGenAI } from "@google/genai";
import { parseAllKnowledgeChunks } from "../knowledge/parser.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const INDEX_PATH = path.resolve(__dirname, "../data/vector_index.json");

const STOPWORDS = new Set([
  "the", "a", "an", "is", "are", "was", "were", "be", "been", "to", "of", "and", "or",
  "in", "on", "at", "for", "with", "about", "what", "which", "who", "how", "why", "tell",
  "me", "explain", "his", "he", "him", "harsha", "can", "does", "did", "has", "have",
]);

function tokenize(text) {
  return String(text || "")
    .toLowerCase()
    .split(/[^a-z0-9+#.]+/g)
    .filter((t) => t.length > 0 && !STOPWORDS.has(t));
}

function cosineSimilarity(vecA, vecB) {
  if (!vecA || !vecB || vecA.length !== vecB.length || vecA.length === 0) return 0;
  let dot = 0;
  let normA = 0;
  let normB = 0;
  for (let i = 0; i < vecA.length; i += 1) {
    dot += vecA[i] * vecB[i];
    normA += vecA[i] * vecA[i];
    normB += vecB[i] * vecB[i];
  }
  const denom = Math.sqrt(normA) * Math.sqrt(normB);
  return denom === 0 ? 0 : dot / denom;
}

function hashText(text) {
  return crypto.createHash("sha256").update(text).digest("hex").slice(0, 16);
}

export class VectorStore {
  constructor({ apiKey = "", embeddingModel = "gemini-embedding-001" } = {}) {
    this.apiKey = apiKey;
    this.embeddingModel = embeddingModel;
    this.chunks = [];
    this.hasSemanticEmbeddings = false;
    this.lastIndexedAt = null;
  }

  setApiKey(apiKey, embeddingModel) {
    this.apiKey = apiKey || "";
    if (embeddingModel) this.embeddingModel = embeddingModel;
  }

  async #embedBatch(texts) {
    if (!this.apiKey) return null;
    const ai = new GoogleGenAI({ apiKey: this.apiKey });
    const modelsToTry = Array.from(
      new Set([this.embeddingModel, "gemini-embedding-001", "text-embedding-004"])
    );

    for (const model of modelsToTry) {
      try {
        const res = await ai.models.embedContent({
          model,
          contents: texts,
        });
        if (res?.embeddings && res.embeddings.length === texts.length) {
          this.embeddingModel = model;
          return res.embeddings.map((e) => e.values);
        }
      } catch (err) {
        console.warn(`[RAG] Embedding attempt with ${model} failed: ${err.message}`);
      }
    }
    return null;
  }

  async initialize({ forceReindex = false } = {}) {
    const parsedChunks = await parseAllKnowledgeChunks();

    let cachedById = new Map();
    if (!forceReindex && fs.existsSync(INDEX_PATH)) {
      try {
        const saved = JSON.parse(fs.readFileSync(INDEX_PATH, "utf8"));
        if (Array.isArray(saved.chunks)) {
          cachedById = new Map(saved.chunks.map((c) => [c.id, c]));
        }
      } catch {
        cachedById = new Map();
      }
    }

    const prepared = parsedChunks.map((chunk) => {
      const contentHash = hashText(chunk.text);
      const cached = cachedById.get(chunk.id);
      const reuseEmbedding =
        !forceReindex &&
        cached &&
        cached.contentHash === contentHash &&
        Array.isArray(cached.embedding) &&
        cached.embedding.length > 0;

      return {
        ...chunk,
        contentHash,
        tokens: tokenize(`${chunk.title} ${chunk.tags.join(" ")} ${chunk.text}`),
        embedding: reuseEmbedding ? cached.embedding : null,
      };
    });

    const missingIndices = [];
    prepared.forEach((c, idx) => {
      if (!c.embedding) missingIndices.push(idx);
    });

    if (missingIndices.length > 0 && this.apiKey) {
      const batchSize = 12;
      for (let i = 0; i < missingIndices.length; i += batchSize) {
        const slice = missingIndices.slice(i, i + batchSize);
        const texts = slice.map((idx) => prepared[idx].text);
        const vectors = await this.#embedBatch(texts);
        if (vectors) {
          slice.forEach((chunkIdx, vecIdx) => {
            prepared[chunkIdx].embedding = vectors[vecIdx];
          });
        }
      }
    }

    this.chunks = prepared;
    this.hasSemanticEmbeddings = prepared.some((c) => Array.isArray(c.embedding) && c.embedding.length > 0);
    this.lastIndexedAt = new Date().toISOString();

    fs.mkdirSync(path.dirname(INDEX_PATH), { recursive: true });
    fs.writeFileSync(
      INDEX_PATH,
      JSON.stringify(
        {
          embeddingModel: this.embeddingModel,
          hasSemanticEmbeddings: this.hasSemanticEmbeddings,
          lastIndexedAt: this.lastIndexedAt,
          chunks: this.chunks.map(({ tokens: _tokens, ...rest }) => rest),
        },
        null,
        2
      )
    );

    return {
      totalChunks: this.chunks.length,
      hasSemanticEmbeddings: this.hasSemanticEmbeddings,
      embeddingModel: this.embeddingModel,
      lastIndexedAt: this.lastIndexedAt,
    };
  }

  /**
   * Hybrid Semantic + Lexical Reranking Search with optional category metadata filter.
   */
  async search(query, { topK = 5, category = "all" } = {}) {
    if (this.chunks.length === 0) {
      await this.initialize();
    }

    const candidates =
      category && category !== "all"
        ? this.chunks.filter((c) => c.category === category)
        : this.chunks;

    if (candidates.length === 0) return [];

    let queryVector = null;
    if (this.hasSemanticEmbeddings && this.apiKey) {
      const embedded = await this.#embedBatch([query]);
      if (embedded && embedded[0]) queryVector = embedded[0];
    }

    const queryTokens = tokenize(query);
    const totalDocs = candidates.length;

    // Document frequencies for BM25-style IDF weighting
    const df = new Map();
    for (const chunk of candidates) {
      const unique = new Set(chunk.tokens);
      for (const tok of unique) {
        df.set(tok, (df.get(tok) || 0) + 1);
      }
    }

    const scored = candidates.map((chunk) => {
      const semanticScore =
        queryVector && chunk.embedding ? Math.max(0, cosineSimilarity(queryVector, chunk.embedding)) : 0;

      // Whole-token lexical relevance (prevents naive substring bugs like "c" in "capable")
      let lexicalScore = 0;
      if (queryTokens.length > 0) {
        const chunkTokenCounts = new Map();
        for (const t of chunk.tokens) {
          chunkTokenCounts.set(t, (chunkTokenCounts.get(t) || 0) + 1);
        }

        let matchedWeight = 0;
        let totalWeight = 0;
        for (const qt of queryTokens) {
          const idf = Math.log(1 + (totalDocs + 1) / ((df.get(qt) || 0) + 1));
          totalWeight += idf;
          const tf = chunkTokenCounts.get(qt) || 0;
          if (tf > 0) {
            matchedWeight += idf * (1 + Math.log(tf));
          }
        }
        lexicalScore = totalWeight > 0 ? Math.min(1, matchedWeight / (totalWeight * 1.4)) : 0;
      }

      // Metadata title/tag boost
      const lowerTitle = chunk.title.toLowerCase();
      const titleBoost = queryTokens.some((qt) => qt.length > 2 && lowerTitle.includes(qt)) ? 0.12 : 0;

      const combinedScore = queryVector
        ? semanticScore * 0.72 + lexicalScore * 0.28 + titleBoost
        : lexicalScore + titleBoost;

      return {
        id: chunk.id,
        category: chunk.category,
        source: chunk.source,
        title: chunk.title,
        tags: chunk.tags,
        text: chunk.text,
        semanticScore: Number(semanticScore.toFixed(4)),
        lexicalScore: Number(lexicalScore.toFixed(4)),
        score: Number(combinedScore.toFixed(4)),
      };
    });

    return scored.sort((a, b) => b.score - a.score).slice(0, topK);
  }
}
