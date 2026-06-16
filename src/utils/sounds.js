/**
 * sounds.js — Web Audio API sound effects (no external deps)
 *
 * AudioContext is lazy-initialised on first call so the browser
 * doesn't complain about auto-play policies.
 */

let audioCtx = null;

function getCtx() {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  }
  // Resume in case the context was suspended (browser policy)
  if (audioCtx.state === 'suspended') audioCtx.resume();
  return audioCtx;
}

/**
 * Internal helper — plays a single tone.
 * @param {number} freq      Hz
 * @param {OscillatorType} type  'sine' | 'square' | 'sawtooth' | 'triangle'
 * @param {number} duration  seconds
 * @param {number} volume    0 – 1
 */
function tone(freq, type, duration, volume) {
  try {
    const ctx  = getCtx();
    const osc  = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.type           = type;
    osc.frequency.value = freq;

    gain.gain.setValueAtTime(volume, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + duration);

    osc.start(ctx.currentTime);
    osc.stop(ctx.currentTime + duration);
  } catch (_) {
    // Silently fail — sounds are non-critical
  }
}

/** Soft tick for a correct keystroke */
export const playCorrect = () => tone(900, 'sine', 0.05, 0.06);

/** Short buzz for a wrong keystroke */
export const playError = () => tone(180, 'sawtooth', 0.1, 0.08);

/** Short ascending chime when the game ends */
export function playFinish() {
  [523, 659, 784, 1047].forEach((freq, i) => {
    setTimeout(() => tone(freq, 'sine', 0.2, 0.09), i * 90);
  });
}
