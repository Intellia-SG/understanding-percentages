// src/features/reflect/ReflectPhase.jsx
import React, { useState } from 'react';
import { FloatingSymbols } from '../../components/FloatingSymbols.jsx';
import { WORLDS } from '../../config/worlds.config.js';
import { narrate, playClickSound, playCorrectChime, playWrongSound } from '../../utils/audio.js';

const RECAP_QUESTIONS = [
  {
    id: 'recap-a',
    prompt: 'Priya sold 42 out of 100 stickers at the fair booth. What percent of the stickers are STILL LEFT on the board?',
    options: [
      { text: '58% (because 42% + 58% = 100%)', correct: true },
      { text: '42% (the same as the stickers sold)', correct: false },
      { text: '142% (add 100 and 42 together)', correct: false },
      { text: '4.2% (divide by 10)', correct: false },
    ],
    explanation: 'A full board is always 100%. Since 42% are sold, 100% − 42% = 58% remain!',
  },
  {
    id: 'recap-b',
    prompt: 'Dev wrote that 3/4 of the fair books were sold. Which fraction, decimal, and percent all show the SAME amount?',
    options: [
      { text: '3/4 = 75/100 = 0.75 = 75%', correct: true },
      { text: '3/4 = 34/100 = 0.34 = 34%', correct: false },
      { text: '3/4 = 40/100 = 0.40 = 40%', correct: false },
      { text: '3/4 = 25/100 = 0.25 = 25%', correct: false },
    ],
    explanation: '3/4 is equivalent to 75/100, which writes as 0.75 as a decimal and 75% as a percent.',
  },
  {
    id: 'recap-c',
    prompt: 'A $40 Art Kit is on sale for 20% OFF. How much do you PAY after the discount?',
    options: [
      { text: '$32 (save $8, so $40 − $8 = $32)', correct: true },
      { text: '$8 (that is the discount saved)', correct: false },
      { text: '$20 (subtract 20 directly from $40)', correct: false },
      { text: '$48 (add $8 instead of subtracting)', correct: false },
    ],
    explanation: '10% of $40 is $4, so 20% of $40 is $8 saved. Subtracting $8 from $40 gives $32!',
  },
];

export default function ReflectPhase({
  xp = 0,
  stars = 0,
  bestStreak = 0,
  worldResults = Array(10).fill(null),
  muted = false,
  onComplete,
}) {
  const [recapIdx, setRecapIdx] = useState(0);
  const [recapAnswers, setRecapAnswers] = useState({});
  const [recapCompleted, setRecapCompleted] = useState(false);
  const [reflectionText, setReflectionText] = useState('');
  const [recapFeedback, setRecapFeedback] = useState(null);

  const minLength = 10;
  const currentRecapQ = RECAP_QUESTIONS[recapIdx];
  const charCount = reflectionText.trim().length;

  const handleRecapSelect = (opt) => {
    playClickSound();
    setRecapAnswers((prev) => ({ ...prev, [currentRecapQ.id]: opt.text }));
    if (opt.correct) {
      playCorrectChime();
      setRecapFeedback({ status: 'correct', text: currentRecapQ.explanation });
    } else {
      playWrongSound();
      setRecapFeedback({ status: 'wrong', text: `Check the rule: ${currentRecapQ.explanation}` });
    }
  };

  const handleNextRecap = () => {
    playClickSound();
    setRecapFeedback(null);
    if (recapIdx < RECAP_QUESTIONS.length - 1) {
      setRecapIdx((i) => i + 1);
    } else {
      setRecapCompleted(true);
    }
  };

  const handleSubmit = () => {
    playCorrectChime();
    if (!muted) {
      narrate('Congratulations! You have mastered Understanding Percentages!', true);
    }
    onComplete?.();
  };

  return (
    <div className="flex-1 min-h-0 flex flex-col items-center justify-center p-2 sm:p-4 relative overflow-hidden select-none z-10 w-full">
      <FloatingSymbols />

      <div className="w-full max-w-4xl max-h-[calc(100dvh-var(--header-h,56px)-16px)] reflect-card bg-[#160b38]/95 border-2 border-purple-400/40 rounded-3xl p-4 sm:p-6 shadow-2xl backdrop-blur-md flex flex-col items-center fade-in-up z-20 my-auto overflow-y-auto">
        <div className="phase-band phase-band--reflect w-24 h-1.5 bg-indigo-400 rounded-full mb-2 shadow-[0_0_16px_rgba(129,140,248,0.85)] shrink-0" />

        <h2 className="font-display font-black text-xl sm:text-3xl text-white mb-3 flex items-center gap-2.5 shrink-0">
          <span className="text-2xl sm:text-3xl">🏆</span>
          <span>Percent Debrief &amp; Scorecard</span>
        </h2>

        {/* PART 1: 3-QUESTION CONCEPTUAL RECAP (Sections A, B, C) */}
        {!recapCompleted && currentRecapQ && (
          <div className="w-full bg-[#1e1044]/95 border-2 border-purple-400/40 rounded-2xl p-4 sm:p-5 flex flex-col items-center gap-3 mb-2 shrink-0 fade-in-up">
            <div className="w-full flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs sm:text-sm font-bold text-amber-300 uppercase tracking-wider">
                📝 Conceptual Recap (Question {recapIdx + 1} of {RECAP_QUESTIONS.length})
              </span>
              <span className="text-xs text-slate-300 font-bold">
                Covers Sections A, B &amp; C
              </span>
            </div>

            <p className="font-display font-black text-base sm:text-xl text-white text-center leading-snug">
              {currentRecapQ.prompt}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 w-full">
              {currentRecapQ.options.map((opt, oi) => {
                const isSelected = recapAnswers[currentRecapQ.id] === opt.text;
                const showResult = isSelected && recapFeedback;

                return (
                  <button
                    key={oi}
                    onClick={() => handleRecapSelect(opt)}
                    className={`p-3 rounded-xl border-2 font-display text-xs sm:text-sm text-left transition cursor-pointer flex items-center justify-between ${
                      showResult
                        ? opt.correct
                          ? 'border-emerald-400 bg-emerald-950/80 text-white'
                          : 'border-rose-400 bg-rose-950/80 text-white'
                        : isSelected
                        ? 'border-amber-400 bg-[#32175c] text-white'
                        : 'border-white/15 bg-white/5 text-slate-200 hover:border-cyan-400'
                    }`}
                  >
                    <span className="flex-1 font-bold">{opt.text}</span>
                    <span className="w-6 h-6 rounded-full bg-white/10 flex items-center justify-center text-xs font-mono ml-2 shrink-0">
                      {String.fromCharCode(65 + oi)}
                    </span>
                  </button>
                );
              })}
            </div>

            {recapFeedback && (
              <div className="w-full flex flex-wrap items-center justify-between mt-1 gap-2">
                <span
                  className={`text-xs sm:text-sm font-extrabold flex-1 text-left ${
                    recapFeedback.status === 'correct' ? 'text-emerald-300' : 'text-rose-300'
                  }`}
                >
                  {recapFeedback.text}
                </span>
                <button
                  onClick={handleNextRecap}
                  className="btn-gold text-xs sm:text-sm font-black py-2 px-5 rounded-full shrink-0 cursor-pointer shadow-lg hover:scale-105 transition"
                >
                  {recapIdx < RECAP_QUESTIONS.length - 1 ? 'Next Question →' : 'View Final Scorecard ✓'}
                </button>
              </div>
            )}
          </div>
        )}

        {/* PART 2: SCORECARD & REFLECTION */}
        {recapCompleted && (
          <div className="w-full flex flex-col items-center fade-in-up">
            <div className="grid grid-cols-3 gap-3 w-full mb-3.5 shrink-0">
              <div className="bg-[#1a0e42]/95 border-2 border-purple-400/35 rounded-2xl p-3 flex flex-col items-center text-center shadow-lg">
                <span className="text-xl mb-0.5">✨</span>
                <span className="font-display font-black text-2xl sm:text-3xl text-amber-400">{xp}</span>
                <span className="text-xs font-black text-slate-200">Total XP</span>
              </div>

              <div className="bg-[#1a0e42]/95 border-2 border-purple-400/35 rounded-2xl p-3 flex flex-col items-center text-center shadow-lg">
                <span className="text-xl mb-0.5">⭐</span>
                <span className="font-display font-black text-2xl sm:text-3xl text-amber-400">{stars} / 30</span>
                <span className="text-xs font-black text-slate-200">Stars</span>
              </div>

              <div className="bg-[#1a0e42]/95 border-2 border-purple-400/35 rounded-2xl p-3 flex flex-col items-center text-center shadow-lg">
                <span className="text-xl mb-0.5">🔥</span>
                <span className="font-display font-black text-2xl sm:text-3xl text-amber-400">{bestStreak}</span>
                <span className="text-xs font-black text-slate-200">Best Streak</span>
              </div>
            </div>

            {/* 10 World Results Strip */}
            <div className="w-full flex flex-col items-center mb-3 shrink-0">
              <span className="text-xs font-black text-amber-400 tracking-wider uppercase mb-1.5">
                WORLD QUEST RESULTS
              </span>
              <div className="grid grid-cols-5 sm:grid-cols-10 gap-1.5 w-full">
                {WORLDS.map((w, idx) => {
                  const res = worldResults[idx];
                  return (
                    <div
                      key={w.id}
                      className="bg-[#1a0e42]/80 border border-purple-400/30 rounded-xl p-1.5 flex flex-col items-center justify-between text-center min-h-[48px] shadow-sm"
                    >
                      <span className="text-[11px] font-black text-slate-300">W{idx + 1}</span>
                      <span className="text-xs font-black text-amber-400 mt-0.5">
                        {res != null && res > 0 ? `${res}★` : '—'}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Reflection Prompt to Percy */}
            <div className="w-full flex items-start gap-3 mb-4 shrink-0">
              <div className="w-12 h-12 rounded-full bg-[#1e0e4a] border-2 border-amber-400 flex items-center justify-center text-2xl shadow-lg shrink-0 mt-1">
                🦜
              </div>

              <div className="flex-1 flex flex-col text-left">
                <h3 className="font-display font-black text-sm sm:text-base text-white mb-1.5 leading-tight">
                  Tell Percy: How does knowing 10% help you calculate 20%, 30%, or 50% of a price?
                </h3>

                <div className="w-full bg-[#0e0626] border-2 border-purple-400/40 rounded-2xl p-2.5 flex flex-col shadow-inner">
                  <textarea
                    rows="2"
                    value={reflectionText}
                    onChange={(e) => setReflectionText(e.target.value)}
                    placeholder="Dear Percy, finding 10% first helps because..."
                    className="w-full bg-transparent text-sm sm:text-base font-bold text-white placeholder-slate-400 outline-none resize-none font-sans"
                  />
                  <div className="text-xs font-black text-slate-300 text-right mt-1">
                    {charCount} / {minLength} min characters
                  </div>
                </div>
              </div>
            </div>

            <button
              disabled={charCount < minLength}
              onClick={handleSubmit}
              className="btn-gold font-display font-black text-sm sm:text-base px-8 py-2.5 rounded-full shadow-[0_0_25px_rgba(250,204,21,0.65)] hover:scale-105 transition cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed shrink-0"
            >
              Complete PercentQuest! 🎖️
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export function CelebrationScreen({ xp = 0, stars = 0, onRestart }) {
  return (
    <div className="w-full h-full flex-1 flex flex-col items-center justify-center p-4 relative overflow-hidden select-none z-20">
      <FloatingSymbols />

      <div className="w-full max-w-md glass-card flex flex-col items-center text-center fade-in-up z-30 my-auto py-6 px-6 border-2 border-amber-400/50 rounded-3xl bg-[#160a36]/95 shadow-2xl">
        <span className="text-5xl mb-2 animate-bounce">🎖️🦜</span>

        <div className="bg-[#1c0d38] border border-amber-400/40 text-amber-300 text-xs font-bold px-4 py-1 rounded-full mb-2">
          Grade 5 Math · Understanding Percentages Mastered!
        </div>

        <h1 className="font-display font-black text-2xl sm:text-3xl text-white mb-2">
          Percent Pro Champion!
        </h1>

        <p className="text-slate-300 text-xs sm:text-sm mb-4 leading-relaxed font-extrabold">
          Amazing work! You mastered percentages out of 100, fraction-decimal links, and real-world fair discounts with Priya, Dev, and Percy!
        </p>

        <div className="grid grid-cols-2 gap-3 w-full mb-5">
          <div className="bg-[#1e1342] border border-purple-400/30 rounded-2xl p-2.5 text-center">
            <span className="text-xs text-slate-400 font-bold block">TOTAL XP</span>
            <span className="font-display font-black text-2xl text-amber-300">{xp}</span>
          </div>
          <div className="bg-[#1e1342] border border-purple-400/30 rounded-2xl p-2.5 text-center">
            <span className="text-xs text-slate-400 font-bold block">TOTAL STARS</span>
            <span className="font-display font-black text-2xl text-amber-300">{stars} / 30</span>
          </div>
        </div>

        <button
          onClick={() => {
            playClickSound();
            onRestart();
          }}
          className="btn-gold font-display font-black text-base py-3 px-8 rounded-full shadow-xl hover:scale-105 transition cursor-pointer"
        >
          Play Again 🚀
        </button>
      </div>
    </div>
  );
}
