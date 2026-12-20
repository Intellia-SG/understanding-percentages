// src/features/wonder/WonderPhase.jsx
import React, { useState, useEffect } from 'react';
import { FloatingSymbols } from '../../components/FloatingSymbols.jsx';
import { WONDER_QUESTIONS } from './wonder.constants.js';
import { wonderHookNarration } from '../../utils/narration.js';
import { narrate, stopNarration, playClickSound } from '../../utils/audio.js';

const REACTIONS = [
  { emoji: '🤔', label: 'I Wonder!' },
  { emoji: '💡', label: 'I Think I Know!' },
  { emoji: '😮', label: 'Wow!' },
];

function WonderVisual({ id }) {
  if (id === 1) {
    // 25% OFF a $20 toy -> 4 equal quarters of $5
    return (
      <div className="w-full max-w-md bg-[#14082e] border border-purple-400/30 rounded-2xl p-3 flex flex-col items-center gap-2">
        <div className="flex items-center gap-3">
          <span className="text-3xl">🧸</span>
          <div className="text-left">
            <span className="text-xs font-bold text-slate-300 block">Toy Price Tag</span>
            <span className="font-display font-black text-xl text-white">$20.00</span>
          </div>
          <span className="bg-rose-500/20 border-2 border-rose-400 text-rose-300 font-display font-black text-xs sm:text-sm px-3 py-1 rounded-full">
            25% OFF!
          </span>
        </div>
        <div className="grid grid-cols-4 gap-1.5 w-full">
          {[1, 2, 3, 4].map((q) => (
            <div
              key={q}
              className={`rounded-xl py-1.5 text-center font-mono font-black text-xs border ${
                q === 1
                  ? 'bg-amber-400/20 border-amber-400 text-amber-300'
                  : 'bg-white/5 border-white/15 text-slate-300'
              }`}
            >
              25% = ?
            </div>
          ))}
        </div>
      </div>
    );
  }
  if (id === 2) {
    // 8 out of 10 voted pizza
    return (
      <div className="w-full max-w-md bg-[#14082e] border border-purple-400/30 rounded-2xl p-3 flex flex-col items-center gap-2">
        <div className="grid grid-cols-10 gap-1.5">
          {Array.from({ length: 10 }, (_, i) => (
            <div
              key={i}
              className={`w-6 h-6 sm:w-7 sm:h-7 rounded-lg flex items-center justify-center text-sm border ${
                i < 8
                  ? 'bg-amber-400/25 border-amber-400 shadow-[0_0_8px_rgba(250,204,21,0.4)]'
                  : 'bg-white/5 border-white/15 opacity-50'
              }`}
            >
              {i < 8 ? '🍕' : '🥗'}
            </div>
          ))}
        </div>
        <span className="text-xs font-mono font-black text-amber-300">
          8 out of 10 students = ? out of 100
        </span>
      </div>
    );
  }
  if (id === 3) {
    // 18 out of 20 shots saved
    return (
      <div className="w-full max-w-md bg-[#14082e] border border-purple-400/30 rounded-2xl p-3 flex flex-col items-center gap-2">
        <div className="grid grid-cols-10 gap-1">
          {Array.from({ length: 20 }, (_, i) => (
            <div
              key={i}
              className={`w-5 h-5 sm:w-6 sm:h-6 rounded-md flex items-center justify-center text-xs border ${
                i < 18
                  ? 'bg-emerald-500/25 border-emerald-400 text-emerald-200'
                  : 'bg-rose-500/20 border-rose-400 text-rose-200'
              }`}
            >
              {i < 18 ? '🧤' : '⚽'}
            </div>
          ))}
        </div>
        <span className="text-xs font-mono font-black text-emerald-300">
          18 saved / 20 shots → compare out of 100!
        </span>
      </div>
    );
  }
  if (id === 4) {
    // Glass 0.5 full
    return (
      <div className="w-full max-w-md bg-[#14082e] border border-purple-400/30 rounded-2xl p-3 flex items-center justify-center gap-5">
        <div className="w-14 h-20 rounded-b-xl border-2 border-cyan-300/70 bg-white/5 relative overflow-hidden flex items-end">
          <div className="w-full h-1/2 bg-cyan-400/70 border-t-2 border-cyan-200" />
        </div>
        <div className="text-left">
          <span className="font-mono font-black text-lg text-cyan-300 block">0.5 Full</span>
          <span className="text-xs font-bold text-slate-300">Decimal ↔ Percent = ?%</span>
        </div>
      </div>
    );
  }
  // id === 5: 3/4 to percent
  return (
    <div className="w-full max-w-md bg-[#14082e] border border-purple-400/30 rounded-2xl p-3 flex items-center justify-center gap-5">
      <div className="grid grid-cols-2 gap-1 w-16 h-16">
        {[1, 2, 3, 4].map((s) => (
          <div
            key={s}
            className={`rounded-lg border ${
              s <= 3 ? 'bg-amber-400/80 border-amber-200' : 'bg-white/10 border-white/20'
            }`}
          />
        ))}
      </div>
      <div className="text-left">
        <span className="font-mono font-black text-lg text-amber-300 block">3 / 4 Shaded</span>
        <span className="text-xs font-bold text-slate-300">Same as ? / 100 = ?%</span>
      </div>
    </div>
  );
}

export default function WonderPhase({ onComplete, muted = false }) {
  const [qIdx, setQIdx] = useState(0);
  const [reactionPick, setReactionPick] = useState(null);
  const wonder = WONDER_QUESTIONS[qIdx];

  useEffect(() => {
    if (!muted) {
      const segments = wonderHookNarration(wonder);
      if (segments.length > 0) narrate(segments, true);
    }
    return () => stopNarration();
  }, [wonder, muted]);

  const cycleWonder = () => {
    playClickSound();
    setReactionPick(null);
    setQIdx((i) => (i + 1) % WONDER_QUESTIONS.length);
  };

  return (
    <div className="flex-1 min-h-0 flex flex-col items-center justify-center p-2 sm:p-4 relative overflow-hidden select-none z-10 w-full">
      <FloatingSymbols />

      <div className="w-full max-w-3xl glass-card flex flex-col items-center text-center fade-in-up z-20 my-auto py-3 sm:py-4 px-4 sm:px-6 border-2 border-purple-400/40 rounded-3xl shadow-2xl bg-[#160b38]/95 max-h-[calc(100dvh-var(--header-h,56px)-16px)] overflow-y-auto overflow-x-hidden justify-between gap-2">
        <div className="phase-band phase-band--wonder w-24 h-1.5 bg-purple-400 rounded-full shadow-[0_0_16px_rgba(192,132,252,0.8)] shrink-0" />

        <div className="flex items-center justify-between w-full max-w-xl shrink-0">
          <div className="flex items-center gap-2">
            <span className="text-xl sm:text-2xl">🔍</span>
            <span className="text-purple-300 font-display font-extrabold text-xs sm:text-sm tracking-wider uppercase">
              Phase 1: Wonder & Curiosity
            </span>
          </div>
          <button
            onClick={cycleWonder}
            className="text-xs font-display font-bold px-3 py-1 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 text-amber-300 cursor-pointer transition"
          >
            Mystery {qIdx + 1}/{WONDER_QUESTIONS.length} 🎲
          </button>
        </div>

        <h2 className="font-display font-black text-xl sm:text-2xl md:text-3xl text-purple-100 max-w-2xl leading-snug shrink-0">
          <span className="mr-2">{wonder.emoji}</span>
          {wonder.question}
        </h2>

        {/* Visual Mystery Box */}
        <div className="w-full bg-[#1e143c]/90 border border-purple-400/30 rounded-2xl p-3 flex flex-col items-center gap-2 shadow-xl shrink-0">
          <WonderVisual id={wonder.id} />
          <p className="text-slate-200 text-xs sm:text-sm max-w-xl leading-relaxed font-semibold">
            {wonder.subtext}
          </p>

          {/* Tappable Reactions */}
          <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
            {REACTIONS.map((item, idx) => {
              const isSelected = reactionPick === idx;
              return (
                <button
                  key={idx}
                  onClick={() => {
                    playClickSound();
                    setReactionPick(idx);
                  }}
                  className={`px-3.5 py-1.5 rounded-full font-display font-bold text-xs sm:text-sm flex items-center gap-1.5 border transition cursor-pointer ${
                    isSelected
                      ? 'bg-amber-400 text-slate-950 border-amber-200 shadow-[0_0_14px_rgba(250,204,21,0.6)] scale-105'
                      : 'bg-white/10 hover:bg-white/15 text-white border-white/15'
                  }`}
                >
                  <span>{item.emoji}</span>
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Mascot Thinking Bubble */}
        <div className="flex items-center gap-2.5 bg-[#14082c]/90 border border-purple-500/40 rounded-2xl px-3.5 py-2 shrink-0 max-w-xl shadow-md">
          <div className="w-8 h-8 rounded-xl bg-amber-400/20 border border-amber-400/50 text-amber-300 flex items-center justify-center font-bold text-base shrink-0">
            🦜
          </div>
          <p className="text-slate-100 text-xs sm:text-sm font-bold text-left leading-snug">
            "Percent means <span className="text-amber-300">out of 100</span> — let's join Priya and Dev at the School Fair to see how it works!"
          </p>
        </div>

        <button
          onClick={() => {
            playClickSound();
            onComplete();
          }}
          className="btn-gold text-xs sm:text-sm md:text-base font-black px-8 py-2.5 rounded-full flex items-center gap-2 cursor-pointer shadow-lg hover:scale-105 transition shrink-0"
        >
          <span>Explore the Fair Story (A, B, C)</span>
          <span>→</span>
        </button>
      </div>
    </div>
  );
}
