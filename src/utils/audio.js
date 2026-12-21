// src/utils/audio.js
//
// Core audio engine: static Alice (.mp3) → dynamic (ElevenLabs Alice API) → silent skip.
// No robotic Web Speech fallback, matching the Alice audio pipeline.

import { audioMap } from './audioMap.js';
import { VOICE_ID, VOICE_MODEL, VOICE_SETTINGS } from '../config/audio.config.js';

const BASE_URL = import.meta.env.BASE_URL || '/';

let _currentAudio = null;
let _isMuted = false;
const _elevenLabsCache = new Map();

export function setMuted(muted) {
  _isMuted = muted;
  if (muted) {
    stopAudio();
  }
}

export function isMuted() {
  return _isMuted;
}

/**
 * Resolve a playable URL for a narration segment.
 * 1. Exact match in audioMap → static Alice .mp3 asset.
 * 2. Dynamic ElevenLabs Alice request (cached in-memory) if API key present.
 * 3. null → caller skips silently.
 */
export async function getAudioUrl(segment) {
  const { text, style = 'statement' } = segment;
  if (!text) return null;

  // 1. Static pre-generated Alice asset
  if (audioMap[text]) {
    const path = audioMap[text];
    return path.startsWith('http') ? path : `${BASE_URL}${path.replace(/^\//, '')}`;
  }

  // 2. Dynamic generation via ElevenLabs Alice (requires API key)
  const apiKey = import.meta.env.VITE_ELEVENLABS_API_KEY;
  if (!apiKey) return null;

  const cacheKey = `${style}::${text}`;
  if (_elevenLabsCache.has(cacheKey)) {
    return _elevenLabsCache.get(cacheKey);
  }

  try {
    const settings = VOICE_SETTINGS[style] || VOICE_SETTINGS.statement;
    const response = await fetch(
      `https://api.elevenlabs.io/v1/text-to-speech/${VOICE_ID}`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'xi-api-key': apiKey,
        },
        body: JSON.stringify({
          text,
          model_id: VOICE_MODEL,
          voice_settings: settings,
        }),
      }
    );

    if (!response.ok) return null;

    const blob = await response.blob();
    const url = URL.createObjectURL(blob);
    _elevenLabsCache.set(cacheKey, url);
    return url;
  } catch {
    return null;
  }
}

/**
 * Stop any currently playing narration.
 */
export function stopAudio() {
  if (_currentAudio) {
    _currentAudio.pause();
    _currentAudio.currentTime = 0;
    _currentAudio = null;
  }
}

/**
 * Play a single narration segment. Resolves when playback ends.
 */
export async function speak(segment) {
  if (_isMuted || !segment?.text) return;

  const url = await getAudioUrl(segment);
  if (!url) return;

  stopAudio();

  return new Promise((resolve) => {
    const audio = new Audio(url);
    _currentAudio = audio;
    audio.onended = () => {
      if (_currentAudio === audio) _currentAudio = null;
      resolve();
    };
    audio.onerror = () => {
      if (_currentAudio === audio) _currentAudio = null;
      resolve();
    };
    audio.play().catch(() => {
      if (_currentAudio === audio) _currentAudio = null;
      resolve();
    });
  });
}

/**
 * Play a sequence of narration segments back-to-back, preloading
 * segment i+1 while segment i plays.
 */
export async function narrate(segments, { onSegmentStart, shouldContinue } = {}) {
  if (!segments || segments.length === 0) return;

  let nextUrlPromise = getAudioUrl(segments[0]);

  for (let i = 0; i < segments.length; i++) {
    if (shouldContinue && !shouldContinue()) return;
    if (_isMuted) return;

    const url = await nextUrlPromise;
    if (shouldContinue && !shouldContinue()) return;
    if (_isMuted) return;

    if (i + 1 < segments.length) {
      nextUrlPromise = getAudioUrl(segments[i + 1]);
    }

    if (onSegmentStart) onSegmentStart(i, segments[i]);

    if (!url) continue;

    await new Promise((resolve) => {
      stopAudio();
      const audio = new Audio(url);
      _currentAudio = audio;
      audio.onended = () => {
        if (_currentAudio === audio) _currentAudio = null;
        resolve();
      };
      audio.onerror = () => {
        if (_currentAudio === audio) _currentAudio = null;
        resolve();
      };
      audio.play().catch(() => {
        if (_currentAudio === audio) _currentAudio = null;
        resolve();
      });
    });
  }
}

export function preloadNarration(segment) {
  return getAudioUrl(segment);
}

// ── Lightweight tone-based sound effects (click/correct/wrong/etc.) ──
let _audioCtx = null;
function getCtx() {
  if (!_audioCtx) _audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  return _audioCtx;
}
function tone(freq, dur, type = 'sine', vol = 0.22) {
  if (_isMuted) return;
  try {
    const ctx = getCtx();
    if (ctx.state === 'suspended') ctx.resume();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(vol, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + dur);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + dur);
  } catch { /* ignore */ }
}
export const sounds = {
  click:   () => tone(440, 0.06, 'square', 0.1),
  correct: () => { tone(523, 0.1); setTimeout(() => tone(784, 0.16), 90); },
  wrong:   () => tone(180, 0.22, 'sawtooth', 0.14),
  streak:  () => { tone(659, 0.1); setTimeout(() => tone(880, 0.18), 80); },
  badge:   () => { tone(523, 0.12); setTimeout(() => tone(659, 0.12), 100); setTimeout(() => tone(880, 0.2), 200); },
};
