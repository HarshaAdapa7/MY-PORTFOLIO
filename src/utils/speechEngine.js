/**
 * Browser Web Speech API helper for Harsha's Speaking Portrait & AI Copilot.
 * Picks a natural English voice when available and falls back cleanly to timed
 * captions if speechSynthesis is unsupported in the current environment.
 */

export function isSpeechSupported() {
  return typeof window !== "undefined" && "speechSynthesis" in window;
}

export function pickPreferredVoice() {
  if (!isSpeechSupported()) return null;
  const voices = window.speechSynthesis.getVoices();
  if (!voices || voices.length === 0) return null;

  const priorities = [
    (v) => v.lang.startsWith("en-IN") && /natural|google|ravi|prabhat|heera|neerja/i.test(v.name),
    (v) => v.lang.startsWith("en-IN"),
    (v) => v.lang.startsWith("en-US") && /natural|google|guy|aria|mark|david/i.test(v.name),
    (v) => v.lang.startsWith("en"),
  ];

  for (const matcher of priorities) {
    const found = voices.find(matcher);
    if (found) return found;
  }
  return voices[0];
}

export function stopSpeaking() {
  if (isSpeechSupported()) {
    window.speechSynthesis.cancel();
  }
}

export function speakText(text, { rate = 1.0, pitch = 1.0, onEnd, onError } = {}) {
  if (!isSpeechSupported()) {
    const words = text.split(/\s+/).length;
    const approxMs = Math.max(1800, Math.min(9000, words * 330));
    const timer = setTimeout(() => onEnd?.(), approxMs);
    return () => clearTimeout(timer);
  }

  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  const voice = pickPreferredVoice();
  if (voice) utterance.voice = voice;
  utterance.lang = voice?.lang || "en-IN";
  utterance.rate = rate;
  utterance.pitch = pitch;

  let finished = false;
  utterance.onend = () => {
    if (!finished) {
      finished = true;
      onEnd?.();
    }
  };
  utterance.onerror = () => {
    if (!finished) {
      finished = true;
      onError ? onError() : onEnd?.();
    }
  };

  window.speechSynthesis.speak(utterance);

  return () => {
    finished = true;
    window.speechSynthesis.cancel();
  };
}
