// src/features/story/StoryPhase.jsx
import React, { useState, useEffect } from 'react';
import FloatingSymbols from '../../components/FloatingSymbols.jsx';
import { STORY_SLIDES } from './storyScripts/slides.js';
import { storyNarrations } from '../../utils/narration.js';
import { sounds } from '../../utils/audio.js';

export default function StoryPhase({ onComplete, playNarration, stop, audioEnabled, onSlideChange }) {
  const [slideIdx, setSlideIdx] = useState(0);
  const [imageError, setImageError] = useState(false);

  const total = STORY_SLIDES.length; // 3 sections: A, B, C
  const slide = STORY_SLIDES[slideIdx];
  const isLast = slideIdx === total - 1;

  useEffect(() => {
    onSlideChange?.({ current: slideIdx + 1, total, letter: slide.section });
    setImageError(false);
  }, [slideIdx, total, slide.section, onSlideChange]);

  useEffect(() => {
    if (audioEnabled) {
      const segs = storyNarrations.conversion[slideIdx];
      if (segs) {
        playNarration?.(Array.isArray(segs) ? segs : [segs]);
      }
    }
    return () => {
      stop?.();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [slideIdx, audioEnabled]);

  const goTo = (idx) => {
    sounds.click();
    stop?.();
    setSlideIdx(idx);
  };

  const goNext = () => {
    sounds.click();
    stop?.();
    if (!isLast) {
      setSlideIdx((i) => i + 1);
    } else {
      onComplete?.();
    }
  };

  const goPrev = () => {
    if (slideIdx > 0) {
      sounds.click();
      stop?.();
      setSlideIdx((i) => i - 1);
    }
  };

  return (
    <div className="flex-1 min-h-0 flex flex-col items-center justify-center p-2 sm:p-4 relative overflow-hidden select-none z-10 w-full h-full">
      <FloatingSymbols />

      <div className="w-full max-w-5xl max-h-[calc(100dvh-var(--header-h,64px)-18px)] h-full bg-[#160b36]/95 border-2 border-purple-400/40 rounded-3xl p-4 sm:p-6 shadow-2xl backdrop-blur-md flex flex-col justify-between fade-in-up z-20 my-auto overflow-hidden">
        {/* Top Header Row: Section Counter & A/B/C Pills */}
        <div className="w-full flex items-center justify-between border-b border-white/15 pb-2.5 shrink-0 gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <span className="text-amber-400 text-xs sm:text-base font-black uppercase tracking-wider shrink-0">
              Section {slide.section} ({slide.panel} of {total})
            </span>
            <span className="text-white/30 hidden sm:inline">•</span>
            <span className="text-purple-300 text-xs sm:text-base font-extrabold truncate hidden sm:inline">
              Zara &amp; Kabir&apos;s School Fair
            </span>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            {STORY_SLIDES.map((s, i) => (
              <button
                key={s.section}
                onClick={() => goTo(i)}
                className={`h-7 px-3 rounded-full font-display font-black text-xs transition-all cursor-pointer flex items-center gap-1 ${
                  i === slideIdx
                    ? 'bg-amber-400 text-slate-950 shadow-[0_0_12px_rgba(250,204,21,0.65)] scale-105'
                    : 'bg-white/10 hover:bg-white/25 text-slate-200'
                }`}
                title={`Go to Section ${s.section}`}
              >
                <span>{s.section}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Middle Two-Column Body Content */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-6 items-stretch flex-1 min-h-0 py-2.5 overflow-hidden">
          {/* Left Column: Illustration + Character Dialogue */}
          <div className="md:col-span-5 flex flex-col h-full justify-between gap-2.5 min-h-0 overflow-hidden">
            <div className="relative rounded-2xl overflow-hidden shadow-xl border-2 border-white/20 flex-1 min-h-[150px] w-full bg-[#12072b] flex items-center justify-center">
              {!imageError ? (
                <img
                  key={slide.image}
                  src={slide.image}
                  alt={slide.imageAlt || slide.title}
                  onError={() => setImageError(true)}
                  className="w-full h-full object-contain rounded-xl transition-transform duration-500 ease-out hover:scale-[1.02]"
                />
              ) : (
                <div
                  style={{ backgroundColor: slide.imageBg || '#1e0e45' }}
                  className="w-full h-full flex flex-col items-center justify-center p-4 text-center select-none"
                >
                  <span className="text-5xl mb-2">{slide.imageEmoji}</span>
                  <span className="font-display font-black text-lg text-amber-300">
                    {slide.title}
                  </span>
                </div>
              )}
            </div>

            <div className="w-full bg-[#1e0e45]/95 border-2 border-amber-400/50 rounded-2xl px-3.5 py-2.5 flex items-center gap-3 backdrop-blur-md shadow-lg shrink-0">
              <span className="text-2xl sm:text-3xl shrink-0">{slide.characterEmoji}</span>
              <div className="text-left flex-1 min-w-0">
                <span className="text-xs font-mono font-black text-amber-400 block tracking-wider uppercase mb-0.5">
                  {slide.character}:
                </span>
                <span className="text-xs sm:text-sm font-extrabold text-amber-100 leading-snug block">
                  &ldquo;{slide.bubble}&rdquo;
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Narrative Typography & Takeaway Pill */}
          <div className="md:col-span-7 flex flex-col justify-between h-full gap-3 min-h-0 overflow-y-auto pr-1">
            <div className="flex-1 flex flex-col justify-center">
              <div className="inline-flex items-center gap-2 self-start bg-amber-400/15 border border-amber-400/40 text-amber-300 text-xs font-display font-black px-3 py-1 rounded-full mb-2.5">
                <span>Section {slide.section}</span>
                <span>·</span>
                <span>Grade 5 Math Story</span>
              </div>

              <h2 className="font-display font-black text-xl sm:text-3xl md:text-4xl text-amber-300 leading-tight mb-3 drop-shadow-[0_2px_12px_rgba(250,204,21,0.3)]">
                {slide.title}
              </h2>

              <p className="text-slate-100 text-sm sm:text-base md:text-lg leading-relaxed font-bold tracking-normal">
                {slide.text}
              </p>
            </div>

            <div className="w-full bg-[#200f48]/90 border-2 border-amber-400/60 rounded-2xl px-4 py-3 text-center text-amber-300 font-display font-black text-sm sm:text-base md:text-lg flex items-center justify-center gap-2.5 shadow-xl shrink-0">
              <span className="text-lg">✨</span>
              <span className="leading-snug">{slide.highlight}</span>
              <span className="text-lg">✨</span>
            </div>
          </div>
        </div>

        {/* Bottom Navigation Buttons Row */}
        <div className="w-full flex items-center justify-between pt-2.5 border-t border-white/15 shrink-0 gap-2">
          <button
            onClick={goPrev}
            disabled={slideIdx === 0}
            className="btn-secondary text-xs sm:text-sm font-extrabold px-5 py-2 rounded-full cursor-pointer transition disabled:opacity-30 disabled:cursor-not-allowed shadow-md"
          >
            ← Back
          </button>

          <span className="text-xs sm:text-sm font-extrabold text-slate-300 hidden sm:inline truncate">
            Section {slide.section}: <strong className="text-white">{slide.title}</strong>
          </span>

          <button
            onClick={goNext}
            className="btn-gold font-display font-black text-xs sm:text-sm px-6 py-2.5 rounded-full shadow-[0_0_20px_rgba(250,204,21,0.6)] hover:scale-105 transition cursor-pointer flex items-center gap-2"
          >
            <span>
              {isLast ? 'Enter Simulation Lab 🧪' : `Next: Section ${STORY_SLIDES[slideIdx + 1].section}`}
            </span>
            <span>→</span>
          </button>
        </div>
      </div>
    </div>
  );
}
