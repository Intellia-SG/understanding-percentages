// src/features/wonder/WonderPhase.jsx
import React, { useState, useEffect, useMemo } from 'react';
import FloatingSymbols from '../../components/FloatingSymbols.jsx';
import { WONDER_QUESTIONS } from './wonder.constants.js';
import { wonderHookNarration } from '../../utils/narration.js';

const REACTIONS = [
  { emoji: '🤔', label: 'I Wonder!' },
  { emoji: '💡', label: 'I Think I Know!' },
  { emoji: '😮', label: 'Aha!' },
];

export default function WonderPhase({ onComplete, playNarration, stop, audioEnabled }) {
  const [reactionPick, setReactionPick] = useState(null);
  const wonder = useMemo(
    () => WONDER_QUESTIONS[Math.floor(Math.random() * WONDER_QUESTIONS.length)],
    []
  );

  useEffect(() => {
    if (audioEnabled) {
      const segments = wonderHookNarration(wonder);
      if (segments.length > 0) playNarration?.(segments);
    }
    return () => stop?.();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [wonder, audioEnabled]);

  return (
    <div className="flex-1 min-h-0 flex flex-col items-center justify-center p-2 sm:p-4 relative overflow-hidden select-none z-10 w-full h-full">
      <FloatingSymbols />

      <div className="w-full max-w-3xl glass-card flex flex-col items-center text-center fade-in-up z-20 my-auto py-4 sm:py-5 px-4 sm:px-7 border-2 border-purple-400/40 rounded-3xl shadow-2xl bg-[#160b38]/95 max-h-[calc(100dvh-var(--header-h,64px)-16px)] overflow-y-auto overflow-x-hidden justify-between gap-2.5">
        <div className="phase-band phase-band--wonder shrink-0" />

        <div className="flex items-center gap-2 shrink-0">
          <span className="text-xl sm:text-2xl">🔍</span>
          <span className="text-purple-300 font-display font-extrabold text-xs sm:text-sm tracking-wider uppercase">
            Phase 1: Wonder &amp; Curiosity
          </span>
        </div>

        <h2 className="font-display font-black text-xl sm:text-2xl md:text-3xl text-purple-100 max-w-2xl leading-snug shrink-0">
          {wonder.question}
        </h2>

        <div className="w-full bg-[#1e143c]/90 border border-purple-400/30 rounded-2xl p-3 sm:p-4 flex flex-col items-center gap-2.5 shadow-xl shrink-0">
          <div className="w-full max-w-md flex flex-col items-center gap-1.5">
            <div className="text-3xl sm:text-4xl">{wonder.emoji}</div>
            <div className="w-full bg-[#110828] border border-purple-400/30 rounded-xl p-2">
              <div className="grid grid-cols-10 gap-1">
                {Array.from({ length: 20 }, (_, idx) => (
                  <div
                    key={idx}
                    className={`h-3.5 sm:h-4 rounded ${
                      idx < 15
                        ? 'bg-gradient-to-br from-amber-300 to-amber-500 shadow-[0_0_6px_rgba(250,204,21,0.5)]'
                        : 'bg-white/10 border border-dashed border-white/25'
                    }`}
                  />
                ))}
              </div>
              <div className="flex items-center justify-between text-xs font-mono font-bold text-slate-300 mt-1.5">
                <span className="text-amber-300">15 parts shaded</span>
                <span>20 equal parts = 100%</span>
              </div>
            </div>
          </div>

          <p className="text-amber-200 text-xs sm:text-sm max-w-xl leading-relaxed font-bold">
            {wonder.subtext}
          </p>

          <div className="flex justify-center gap-3 pt-1">
            {REACTIONS.map((r, i) => {
              const isSelected = reactionPick === i;
              return (
                <button
                  key={i}
                  onClick={() => setReactionPick(i)}
                  className={`rounded-xl px-3.5 py-2 flex flex-col items-center gap-1 cursor-pointer transition-all border-2 ${
                    isSelected
                      ? 'bg-amber-400/20 border-amber-400 text-amber-300 scale-105 shadow-md'
                      : 'bg-white/5 border-white/10 text-slate-300 hover:bg-white/10'
                  }`}
                >
                  <span className="text-xl sm:text-2xl">{r.emoji}</span>
                  <span className="font-display font-extrabold text-xs">{r.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex items-center gap-2.5 bg-[#14082c]/90 border border-purple-500/40 rounded-2xl px-4 py-2 shrink-0 max-w-xl shadow-md">
          <div className="w-9 h-9 rounded-xl bg-amber-400/20 border border-amber-400/40 text-amber-300 flex items-center justify-center font-bold text-xl shrink-0">
            🦉
          </div>
          <p className="text-slate-100 text-xs sm:text-sm font-bold text-left leading-snug">
            &ldquo;Hmm, I wonder… how can we turn any fraction into an exact percentage out of 100?&rdquo;
          </p>
        </div>

        <button
          onClick={() => {
            stop?.();
            onComplete?.();
          }}
          className="btn-gold text-sm sm:text-base font-black px-8 py-2.5 rounded-full flex items-center gap-2 cursor-pointer shadow-lg hover:scale-105 transition shrink-0"
        >
          <span>Discover the Story</span>
          <span>→</span>
        </button>
      </div>
    </div>
  );
}
