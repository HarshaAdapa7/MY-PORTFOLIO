/**
 * Browser Web Speech API helper for Harsha's Speaking Portrait & AI Copilot.
 * Detects autoplay blocks cleanly so Hero can auto-start on open or on first gesture.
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

export function speakText(
  text,
  { rate = 1.0, pitch = 1.0, onStart, onEnd, onBlocked, onError } = {}
) {
  if (!isSpeechSupported()) {
    const words = text.split(/\s+/).length;
    const approxMs = Math.max(1800, Math.min(9000, words * 330));
    onStart?.();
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

  let settled = false;
  let started = false;

  utterance.onstart = () => {
    started = true;
    onStart?.();
  };

  utterance.onend = () => {
    if (!settled) {
      settled = true;
      onEnd?.();
    }
  };

  utterance.onerror = (event) => {
    if (settled) return;
    settled = true;
    if (event?.error === "not-allowed" && onBlocked) {
      onBlocked();
    } else if (onError) {
      onError(event);
    } else {
      onEnd?.();
    }
  };

  window.speechSynthesis.speak(utterance);

  // Guard for browsers that silently drop autoplay speechSynthesis without firing onerror
  const guardTimer = setTimeout(() => {
    if (!started && !settled && !window.speechSynthesis.speaking && !window.speechSynthesis.pending) {
      settled = true;
      if (onBlocked) onBlocked();
      else onEnd?.();
    }
  }, 550);

  return () => {
    settled = true;
    clearTimeout(guardTimer);
    window.speechSynthesis.cancel();
  };
}
