import { GoogleGenAI, Modality } from "@google/genai";
import { mintEphemeralVoiceToken, searchKnowledgeRAG } from "./harshaApiClient";
import { projectsData } from "../data/projects";
import { profileData } from "../data/profile";

function float32ToPcm16Base64(float32Array, inputSampleRate) {
  const targetRate = 16000;
  let samples = float32Array;

  if (inputSampleRate !== targetRate) {
    const ratio = inputSampleRate / targetRate;
    const newLength = Math.round(float32Array.length / ratio);
    const downsampled = new Float32Array(newLength);
    for (let i = 0; i < newLength; i += 1) {
      const start = Math.floor(i * ratio);
      const end = Math.min(float32Array.length, Math.floor((i + 1) * ratio));
      let sum = 0;
      let count = 0;
      for (let j = start; j < end; j += 1) {
        sum += float32Array[j];
        count += 1;
      }
      downsampled[i] = count > 0 ? sum / count : 0;
    }
    samples = downsampled;
  }

  const pcm16 = new Int16Array(samples.length);
  for (let i = 0; i < samples.length; i += 1) {
    const clamped = Math.max(-1, Math.min(1, samples[i]));
    pcm16[i] = clamped < 0 ? clamped * 0x8000 : clamped * 0x7fff;
  }

  const bytes = new Uint8Array(pcm16.buffer);
  let binary = "";
  const chunkSize = 0x8000;
  for (let i = 0; i < bytes.length; i += chunkSize) {
    binary += String.fromCharCode(...bytes.subarray(i, i + chunkSize));
  }
  return btoa(binary);
}

function base64Pcm24kToFloat32(base64Str) {
  const binary = atob(base64Str);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) {
    bytes[i] = binary.charCodeAt(i);
  }
  const int16 = new Int16Array(bytes.buffer);
  const float32 = new Float32Array(int16.length);
  for (let i = 0; i < int16.length; i += 1) {
    float32[i] = int16[i] / 32768;
  }
  return float32;
}

/**
 * Real-time bidirectional speech-to-speech client backed by Gemini Live API
 * + ephemeral server-minted credentials + live backend RAG tool execution.
 */
export class GeminiLiveVoiceSession {
  constructor({
    onStateChange,
    onVolumeLevel,
    onUserTranscript,
    onAgentTranscript,
    onTurnComplete,
    onToolExecuted,
    onError,
    actionHandlers,
  } = {}) {
    this.onStateChange = onStateChange;
    this.onVolumeLevel = onVolumeLevel;
    this.onUserTranscript = onUserTranscript;
    this.onAgentTranscript = onAgentTranscript;
    this.onTurnComplete = onTurnComplete;
    this.onToolExecuted = onToolExecuted;
    this.onError = onError;
    this.actionHandlers = actionHandlers;

    this.session = null;
    this.micStream = null;
    this.inputCtx = null;
    this.processorNode = null;
    this.silentGainNode = null;
    this.outputCtx = null;
    this.nextPlaybackTime = 0;
    this.activeSources = new Set();
    this.isMuted = false;
    this.isConnected = false;
    this.manualDisconnect = false;
    this.reconnectAttempts = 0;
    this.hasGreeted = false;
  }

  async connect() {
    this.manualDisconnect = false;
    this.onStateChange?.("connecting");

    try {
      // Unlock AudioContext synchronously during the click gesture before any awaits
      // Uses native system sampleRate (e.g. 48kHz) and resamples 24kHz Gemini buffers cleanly
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!this.outputCtx || this.outputCtx.state === "closed") {
        this.outputCtx = new AudioCtx();
      }
      if (this.outputCtx.state === "suspended") {
        this.outputCtx.resume().catch(() => {});
      }
      this.nextPlaybackTime = this.outputCtx.currentTime;

      // 1. Request microphone permission cleanly
      if (!navigator.mediaDevices?.getUserMedia) {
        throw new Error("Microphone access is not supported in this browser.");
      }
      this.micStream = await navigator.mediaDevices.getUserMedia({
        audio: {
          echoCancellation: true,
          noiseSuppression: true,
          autoGainControl: true,
        },
      });

      // 2. Mint short-lived ephemeral token from our secure backend
      const { token, model } = await mintEphemeralVoiceToken();
      const ai = new GoogleGenAI({
        apiKey: token,
        apiVersion: "v1alpha",
      });

      // 3. Open Live API WebSocket session
      const session = await ai.live.connect({
        model,
        config: {
          responseModalities: [Modality.AUDIO],
          inputAudioTranscription: {},
          outputAudioTranscription: {},
        },
        callbacks: {
          onopen: () => {
            this.isConnected = true;
            this.reconnectAttempts = 0;
            this.onStateChange?.("listening");
            this.#startMicStream();
          },
          onmessage: (message) => this.#handleServerMessage(message),
          onerror: (err) => {
            console.error("[LiveVoice] Error:", err);
            this.onError?.(err?.message || "Live voice socket error");
          },
          onclose: (evt) => {
            this.isConnected = false;
            if (!this.manualDisconnect && this.reconnectAttempts < 2) {
              this.reconnectAttempts += 1;
              this.onStateChange?.("reconnecting");
              setTimeout(() => this.connect(), 1200);
            } else {
              this.cleanupAudio();
              this.onStateChange?.("disconnected", evt?.reason || "");
            }
          },
        },
      });

      this.session = session;

      // Speak a concise welcome greeting once connected so the user immediately hears Live Voice
      if (!this.hasGreeted && this.session && this.isConnected) {
        this.hasGreeted = true;
        this.onStateChange?.("thinking");
        this.session.sendClientContent({
          turns:
            "Greet the visitor warmly in two short sentences as Harsha AI, Harsha Adapa's AI representative, and invite them to ask about Harsha's projects, internships, or skills.",
          turnComplete: true,
        });
      }
    } catch (err) {
      this.cleanupAudio();
      this.onStateChange?.("error");
      this.onError?.(err?.message || "Failed to start real-time voice session");
      throw err;
    }
  }

  #startMicStream() {
    if (!this.micStream) return;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    this.inputCtx = new AudioCtx();
    if (this.inputCtx.state === "suspended") {
      this.inputCtx.resume().catch(() => {});
    }

    const source = this.inputCtx.createMediaStreamSource(this.micStream);
    const processor = this.inputCtx.createScriptProcessor(2048, 1, 1);
    const silentGain = this.inputCtx.createGain();
    silentGain.gain.value = 0;

    processor.onaudioprocess = (event) => {
      if (!this.isConnected || this.isMuted || !this.session) return;
      const inputData = event.inputBuffer.getChannelData(0);

      let sumSq = 0;
      for (let i = 0; i < inputData.length; i += 1) {
        sumSq += inputData[i] * inputData[i];
      }
      const rms = Math.min(1, Math.sqrt(sumSq / inputData.length) * 5);
      this.onVolumeLevel?.(rms);

      const base64Audio = float32ToPcm16Base64(inputData, this.inputCtx.sampleRate);
      try {
        this.session.sendRealtimeInput({
          audio: {
            data: base64Audio,
            mimeType: "audio/pcm;rate=16000",
          },
        });
      } catch {
        // socket closing
      }
    };

    source.connect(processor);
    processor.connect(silentGain);
    silentGain.connect(this.inputCtx.destination);
    this.processorNode = processor;
    this.silentGainNode = silentGain;
  }

  async #handleServerMessage(message) {
    if (message.serverContent?.interrupted) {
      this.interruptPlayback();
      this.onStateChange?.("listening");
    }

    const inputTx = message.serverContent?.inputTranscription?.text;
    if (inputTx) {
      this.onUserTranscript?.(inputTx);
    }

    const outputTx = message.serverContent?.outputTranscription?.text;
    if (outputTx) {
      this.onAgentTranscript?.(outputTx);
    }

    const parts = message.serverContent?.modelTurn?.parts || [];
    for (const part of parts) {
      if (part.inlineData?.data) {
        this.onStateChange?.("speaking");
        this.#enqueueAudioOutput(part.inlineData.data);
      }
    }

    if (message.toolCall?.functionCalls?.length) {
      this.onStateChange?.("thinking");
      const functionResponses = [];

      for (const call of message.toolCall.functionCalls) {
        const result = await this.#executeLiveTool(call);
        this.onToolExecuted?.({ name: call.name, args: call.args || {} });
        functionResponses.push({
          id: call.id,
          name: call.name,
          response: result,
        });
      }

      try {
        this.session?.sendToolResponse({ functionResponses });
      } catch (err) {
        console.warn("[LiveVoice] Failed to send tool response:", err);
      }
    }

    if (message.serverContent?.turnComplete) {
      this.onTurnComplete?.();
      if (this.activeSources.size === 0 && !this.isMuted) {
        this.onStateChange?.("listening");
      }
    }
  }

  async #executeLiveTool(call) {
    const { name, args = {} } = call;

    if (name === "search_harsha_knowledge") {
      try {
        const data = await searchKnowledgeRAG(
          String(args.query || ""),
          args.category || "all",
          4
        );
        return {
          results: (data.results || []).map((r) => ({
            source: r.source,
            category: r.category,
            content: r.text,
          })),
        };
      } catch (err) {
        return { error: err.message };
      }
    }

    if (name === "fetch_live_github_repos") {
      try {
        const res = await fetch(
          `https://api.github.com/users/${profileData.githubUsername}/repos?sort=updated&per_page=6`
        );
        const repos = await res.json();
        return {
          repos: repos.map((r) => ({
            name: r.name,
            description: r.description,
            language: r.language,
            stars: r.stargazers_count,
            updated_at: r.updated_at,
          })),
        };
      } catch (err) {
        return { error: err.message };
      }
    }

    if (name === "navigate_to_section") {
      const id = String(args.sectionId || "home").replace(/^#/, "");
      this.actionHandlers?.navigateToSection?.(id);
      return { ok: true, navigatedTo: `#${id}` };
    }

    if (name === "open_project_architecture") {
      const proj = projectsData.find((p) => p.id === args.projectId);
      if (proj) {
        this.actionHandlers?.openProjectModal?.(proj);
        return { ok: true, opened: proj.title, architecture: proj.architecture };
      }
      return { error: "Project not found", availableIds: projectsData.map((p) => p.id) };
    }

    if (name === "open_ats_resume") {
      this.actionHandlers?.openATSResume?.();
      return { ok: true, opened: "ATS Resume Viewer" };
    }

    return { error: `Unknown tool: ${name}` };
  }

  #enqueueAudioOutput(base64Pcm) {
    if (!this.outputCtx) return;
    if (this.outputCtx.state === "suspended") {
      this.outputCtx.resume().catch(() => {});
    }

    const float32 = base64Pcm24kToFloat32(base64Pcm);
    // Gemini Live sends 24kHz PCM; AudioContext at native rate resamples 24kHz buffer automatically
    const buffer = this.outputCtx.createBuffer(1, float32.length, 24000);
    buffer.getChannelData(0).set(float32);

    const src = this.outputCtx.createBufferSource();
    src.buffer = buffer;
    src.connect(this.outputCtx.destination);

    const startTime = Math.max(this.outputCtx.currentTime, this.nextPlaybackTime);
    src.start(startTime);
    this.nextPlaybackTime = startTime + buffer.duration;
    this.activeSources.add(src);

    src.onended = () => {
      this.activeSources.delete(src);
      if (this.activeSources.size === 0 && this.isConnected && !this.isMuted) {
        this.onStateChange?.("listening");
      }
    };
  }

  interruptPlayback() {
    for (const src of this.activeSources) {
      try {
        src.stop();
      } catch {
        // already stopped
      }
    }
    this.activeSources.clear();
    if (this.outputCtx) {
      this.nextPlaybackTime = this.outputCtx.currentTime;
    }
  }

  sendText(text) {
    if (!this.session || !this.isConnected) return false;
    this.interruptPlayback();
    this.onStateChange?.("thinking");
    this.session.sendClientContent({ turns: text, turnComplete: true });
    return true;
  }

  setMuted(muted) {
    this.isMuted = Boolean(muted);
    if (this.isMuted && this.session && this.isConnected) {
      try {
        this.session.sendRealtimeInput({ audioStreamEnd: true });
      } catch {
        // ignore
      }
      this.onVolumeLevel?.(0);
    }
  }

  cleanupAudio() {
    try {
      this.processorNode?.disconnect();
      this.silentGainNode?.disconnect();
    } catch {
      // ignore
    }
    this.processorNode = null;
    this.silentGainNode = null;

    if (this.micStream) {
      this.micStream.getTracks().forEach((t) => t.stop());
      this.micStream = null;
    }

    if (this.inputCtx) {
      this.inputCtx.close().catch(() => {});
      this.inputCtx = null;
    }

    this.interruptPlayback();
    if (this.outputCtx) {
      this.outputCtx.close().catch(() => {});
      this.outputCtx = null;
    }
  }

  disconnect() {
    this.manualDisconnect = true;
    this.isConnected = false;
    this.hasGreeted = false;
    try {
      this.session?.close?.();
    } catch {
      // ignore
    }
    this.session = null;
    this.cleanupAudio();
    this.onStateChange?.("disconnected");
  }
}
