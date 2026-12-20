// src/utils/audio.js
//
// Core audio engine: static (.mp3 via audioMap) -> optional ElevenLabs -> silent skip.
// Also provides crisp Web Audio API sound effects (click, correct, wrong, streak, badge).

import { audioMap } from './audioMap.js';
import { VOICE_ID, VOICE_MODEL, VOICE_SETTINGS } from '../config/audio.config.js';

const BASE_URL = import.meta.env.BASE_URL || '/';

let _currentAudio = null;
let _isMuted = false;
let _playbackSession = 0;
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

export async function getAudioUrl(segment) {
  const seg = typeof segment === 'string' ? { text: segment } : segment;
  const { text, style = 'statement' } = seg || {};
  if (!text) return null;

  if (audioMap[text]) {
    const path = audioMap[text];
    return path.startsWith('http') ? path : `${BASE_URL}${path.replace(/^\//, '')}`;
  }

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

export function stopAudio() {
  _playbackSession++;
  if (_currentAudio) {
    _currentAudio.pause();
    _currentAudio.onended = null;
    _currentAudio.onerror = null;
    _currentAudio = null;
  }
}

export const stopNarration = stopAudio;

export async function narrate(segments, opts = {}) {
  const list = Array.isArray(segments) ? segments : [segments];
  if (!list.length) return;
  const options = typeof opts === 'boolean' ? { restart: opts } : opts;
  if (options.restart) stopAudio();

  const session = _playbackSession;

  for (let i = 0; i < list.length; i++) {
    if (options.shouldContinue && !options.shouldContinue()) return;
    if (session !== _playbackSession) return;
    if (_isMuted) return;

    const seg = typeof list[i] === 'string' ? { text: list[i] } : list[i];
    const url = await getAudioUrl(seg);
    if (!url || session !== _playbackSession || _isMuted) continue;

    if (options.onSegmentStart) options.onSegmentStart(i, seg);

    await new Promise((resolve) => {
      if (_currentAudio) {
        _currentAudio.pause();
        _currentAudio = null;
      }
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
      audio.play().catch(() => resolve());
    });
  }
}

// ── Web Audio API sound effects ─────────────────────────────────────────
let _audioCtx = null;
function getCtx() {
  if (!_audioCtx && typeof window !== 'undefined') {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (AudioCtx) _audioCtx = new AudioCtx();
  }
  if (_audioCtx && _audioCtx.state === 'suspended') {
    _audioCtx.resume().catch(() => {});
  }
  return _audioCtx;
}

function tone(freq, dur, type = 'sine', vol = 0.14) {
  if (_isMuted) return;
  try {
    const ctx = getCtx();
    if (!ctx) return;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, ctx.currentTime);
    gain.gain.setValueAtTime(vol, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + dur);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + dur);
  } catch { /* ignore */ }
}

export function playClickSound() {
  tone(600, 0.05, 'sine', 0.08);
}

export function playCorrectChime() {
  tone(523.25, 0.1, 'triangle', 0.14);
  setTimeout(() => tone(659.25, 0.12, 'triangle', 0.14), 80);
  setTimeout(() => tone(783.99, 0.2, 'triangle', 0.14), 160);
}

export function playWrongSound() {
  tone(190, 0.2, 'sawtooth', 0.12);
}

export const sounds = {
  click: playClickSound,
  correct: playCorrectChime,
  wrong: playWrongSound,
  streak: () => { tone(659, 0.1, 'triangle', 0.14); setTimeout(() => tone(880, 0.18, 'triangle', 0.14), 80); },
  badge: () => {
    tone(523, 0.12, 'triangle', 0.14);
    setTimeout(() => tone(659, 0.12, 'triangle', 0.14), 90);
    setTimeout(() => tone(880, 0.22, 'triangle', 0.14), 180);
  },
};
