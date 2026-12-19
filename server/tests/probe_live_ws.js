import { GoogleGenAI, Modality } from "@google/genai";
import dotenv from "dotenv";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, "../..");

dotenv.config({ path: path.resolve(__dirname, "../.env") });
dotenv.config({ path: path.join(ROOT_DIR, ".env.local") });
dotenv.config({ path: path.join(ROOT_DIR, ".env") });

const apiKey = (
  process.env.GEMINI_API_KEY ||
  process.env.GOOGLE_API_KEY ||
  process.env.VITE_GEMINI_API_KEY ||
  ""
).trim();

const adminClient = new GoogleGenAI({ apiKey, apiVersion: "v1alpha" });
const liveModel = process.env.GEMINI_LIVE_MODEL || "gemini-3.8-live";

console.log("Minting ephemeral token for:", liveModel);
const token = await adminClient.authTokens.create({
  config: {
    uses: 1,
    liveConnectConstraints: {
      model: liveModel,
      config: {
        responseModalities: [Modality.AUDIO],
        inputAudioTranscription: {},
        outputAudioTranscription: {},
        systemInstruction: "You are Harsha AI. Keep answers brief.",
      },
    },
  },
});

console.log("Token minted:", token.name?.slice(0, 20) + "...");

const ephemeralClient = new GoogleGenAI({
  apiKey: token.name,
  apiVersion: "v1alpha",
});

let audioChunks = 0;
let transcripts = "";

await new Promise((resolve, reject) => {
  const timer = setTimeout(() => {
    reject(new Error("Timed out waiting for Live API audio response"));
  }, 20000);

  ephemeralClient.live
    .connect({
      model: liveModel,
      config: {
        responseModalities: [Modality.AUDIO],
        inputAudioTranscription: {},
        outputAudioTranscription: {},
      },
      callbacks: {
        onopen: () => console.log("WS OPENED"),
        onmessage: (msg) => {
          const parts = msg.serverContent?.modelTurn?.parts || [];
          for (const p of parts) {
            if (p.inlineData?.data) {
              audioChunks += 1;
            }
          }
          if (msg.serverContent?.outputTranscription?.text) {
            transcripts += msg.serverContent.outputTranscription.text;
          }
          if (msg.serverContent?.turnComplete) {
            console.log("TURN COMPLETE | Audio chunks:", audioChunks, "| Transcript:", transcripts);
            clearTimeout(timer);
            resolve();
          }
        },
        onerror: (e) => {
          console.error("WS ERROR:", e);
          clearTimeout(timer);
          reject(e);
        },
        onclose: (e) => {
          console.log("WS CLOSED:", e?.code, e?.reason);
        },
      },
    })
    .then((session) => {
      console.log("Sending greeting prompt via sendClientContent...");
      session.sendClientContent({
        turns: "Briefly greet the recruiter in one sentence and invite them to ask a question.",
        turnComplete: true,
      });
    })
    .catch((err) => {
      clearTimeout(timer);
      reject(err);
    });
});
