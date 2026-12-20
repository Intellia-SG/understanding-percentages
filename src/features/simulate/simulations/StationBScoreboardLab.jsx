// src/features/simulate/simulations/StationBScoreboardLab.jsx
// Station B (Aligned with Story Section B): Fraction <-> Decimal <-> Percent Fair Scoreboard Lab
import React, { useState } from 'react';
import { playClickSound, playCorrectChime, playWrongSound, narrate } from '../../../utils/audio.js';
import { LemonadePitcherSvg, PizzaVisualSvg, ChocolateBarSvg } from './FairArtwork.jsx';
import fairBoothsImg from '../../../assets/sim/fair_booths_scene.jpg';

const CHALLENGES = [
  {
    id: 0,
    stall: 'Fresh Lemonade Stand',
    prompt: 'Dev wrote that 0.25 of the Lemonade Pitcher is sold! Select the matching pitcher card on the shelf:',
    givenLabel: 'Decimal Clue',
    givenValue: '0.25',
    bridgeSteps: ['0.25', '25 / 100', '1 / 4', '25%'],
    visualType: 'pitcher',
    correctId: 'p25',
    options: [
      { id: 'p25', pct: 25, frac: '1/4', dec: '0.25', caption: '25% · 1/4' },
      { id: 'p50', pct: 50, frac: '1/2', dec: '0.50', caption: '50% · 1/2' },
      { id: 'p75', pct: 75, frac: '3/4', dec: '0.75', caption: '75% · 3/4' },
      { id: 'p40', pct: 40, frac: '2/5', dec: '0.40', caption: '40% · 2/5' },
    ],
    explanation: '0.25 means 25 hundredths (25/100 = 1/4), which equals 25%!',
  },
  {
    id: 1,
    stall: 'Fair Pizza Slice Booth',
    prompt: 'Priya sold 3/5 of a pizza tray! Select the pizza box that shows the exact same percent:',
    givenLabel: 'Fraction Clue',
    givenValue: '3 / 5',
    bridgeSteps: ['3 / 5', '60 / 100', '0.60', '60%'],
    visualType: 'pizza',
    correctId: 'z60',
    options: [
      { id: 'z40', pct: 40, slices: 2, total: 5, frac: '2/5', caption: '40% (0.4)' },
      { id: 'z60', pct: 60, slices: 3, total: 5, frac: '3/5', caption: '60% (0.6)' },
      { id: 'z80', pct: 80, slices: 4, total: 5, frac: '4/5', caption: '80% (0.8)' },
      { id: 'z20', pct: 20, slices: 1, total: 5, frac: '1/5', caption: '20% (0.2)' },
    ],
    explanation: 'Multiply top and bottom by 20: 3/5 = 60/100 = 0.60 = 60%!',
  },
  {
    id: 2,
    stall: 'Chocolate & Snack Stand',
    prompt: 'Two stalls report sales: Snack Stall sold 0.7 of its chocolate bars, and Book Stall sold 65%. Which chocolate bar matches 0.7?',
    givenLabel: 'Compare Clue',
    givenValue: '0.7 = ?%',
    bridgeSteps: ['0.7', '7 / 10', '70 / 100', '70%'],
    visualType: 'choc',
    correctId: 'c70',
    options: [
      { id: 'c50', pct: 50, shaded: 5, total: 10, caption: '50% (5/10)' },
      { id: 'c60', pct: 60, shaded: 6, total: 10, caption: '60% (6/10)' },
      { id: 'c70', pct: 70, shaded: 7, total: 10, caption: '70% (7/10)' },
      { id: 'c80', pct: 80, shaded: 8, total: 10, caption: '80% (8/10)' },
    ],
    explanation: '0.7 = 0.70 = 70/100 = 70%, which is bigger than 65%!',
  },
];

export default function StationBScoreboardLab({ onComplete, audioEnabled = true }) {
  const [roundIdx, setRoundIdx] = useState(0);
  const [selectedId, setSelectedId] = useState(null);
  const [checked, setChecked] = useState(false);
  const [solved, setSolved] = useState([false, false, false]);

  const challenge = CHALLENGES[roundIdx];
  const isCorrect = selectedId === challenge.correctId;
  const allSolved = solved.every(Boolean);

  const handleSelectOption = (id) => {
    if (checked && isCorrect) return;
    playClickSound();
    setSelectedId(id);
    setChecked(false);
  };

  const handleCheck = () => {
    if (!selectedId) return;
    setChecked(true);
    if (selectedId === challenge.correctId) {
      playCorrectChime();
      const next = [...solved];
      next[roundIdx] = true;
      setSolved(next);
      if (audioEnabled) {
        narrate(challenge.explanation, true);
      }
    } else {
      playWrongSound();
    }
  };

  const goRound = (idx) => {
    playClickSound();
    setRoundIdx(idx);
    setSelectedId(null);
    setChecked(false);
  };

  return (
    <div className="w-full h-full flex flex-col justify-between gap-2 text-white select-none overflow-y-auto">
      {/* 1. Top Challenge Selector & Equivalence Bridge */}
      <div className="bg-[#120728]/95 border border-purple-400/30 rounded-2xl p-2.5 shadow-md shrink-0 flex flex-col gap-1.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            {CHALLENGES.map((c, i) => (
              <button
                key={c.id}
                onClick={() => goRound(i)}
                className={`px-2.5 py-1 rounded-xl text-xs font-display font-black border transition cursor-pointer ${
                  roundIdx === i
                    ? 'bg-cyan-500/25 border-cyan-400 text-cyan-200'
                    : solved[i]
                    ? 'bg-emerald-950/60 border-emerald-400/50 text-emerald-300'
                    : 'bg-white/5 border-white/15 text-slate-300 hover:bg-white/10'
                }`}
              >
                {solved[i] ? `✅ Stall ${i + 1}` : `Stall ${i + 1}`}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-1.5 bg-[#1e1044] border border-amber-400/40 px-3 py-1 rounded-full">
            <span className="text-[11px] font-bold text-slate-300">{challenge.givenLabel}:</span>
            <span className="font-mono font-black text-xs sm:text-sm text-amber-300">{challenge.givenValue}</span>
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          <img
            src={fairBoothsImg}
            alt="School Fair Stalls"
            className="w-12 h-9 rounded-lg object-cover border border-cyan-400/40 shrink-0"
          />
          <p className="font-display font-extrabold text-xs sm:text-sm text-amber-200 leading-snug">
            🏪 {challenge.stall}: <span className="text-white">{challenge.prompt}</span>
          </p>
        </div>
      </div>

      {/* 2. 4 Selectable Visual Fair Stall Items */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 flex-1 min-h-0 items-stretch">
        {challenge.options.map((opt) => {
          const isPicked = selectedId === opt.id;
          const isRight = checked && opt.id === challenge.correctId;
          const isWrong = checked && isPicked && opt.id !== challenge.correctId;

          return (
            <button
              key={opt.id}
              onClick={() => handleSelectOption(opt.id)}
              className={`rounded-2xl border-2 p-2.5 flex flex-col items-center justify-between transition cursor-pointer shadow-lg ${
                isRight
                  ? 'bg-emerald-950/85 border-emerald-400 ring-2 ring-emerald-400/60 scale-[1.02]'
                  : isWrong
                  ? 'bg-rose-950/85 border-rose-400 ring-2 ring-rose-400/60'
                  : isPicked
                  ? 'bg-[#2a155e] border-amber-400 ring-2 ring-amber-400/50 scale-[1.02]'
                  : 'bg-[#120728]/90 border-white/15 hover:border-cyan-400/60 hover:bg-[#1a0b3a]'
              }`}
            >
              <span className="text-[11px] font-mono font-black text-cyan-300 bg-cyan-950/70 px-2.5 py-0.5 rounded-full border border-cyan-400/30">
                {opt.pct}%
              </span>

              <div className="my-1 flex items-center justify-center">
                {challenge.visualType === 'pitcher' && <LemonadePitcherSvg fillPct={opt.pct} size={74} />}
                {challenge.visualType === 'pizza' && <PizzaVisualSvg totalSlices={opt.total} shadedSlices={opt.slices} size={74} />}
                {challenge.visualType === 'choc' && <ChocolateBarSvg total={opt.total} shaded={opt.shaded} size={86} />}
              </div>

              <span className="font-display font-black text-xs sm:text-sm text-white">
                {opt.caption}
              </span>
            </button>
          );
        })}
      </div>

      {/* 3. Equivalence Bridge Preview + Action Console */}
      <div className="bg-[#120728]/95 border border-purple-400/30 rounded-2xl p-2.5 shadow-md shrink-0 flex flex-col gap-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 flex-wrap">
            <span className="text-xs font-bold text-slate-300 mr-1">🔗 Equivalence Bridge:</span>
            {(checked && isCorrect ? challenge.bridgeSteps : [challenge.givenValue, '? / 100', '?%', 'Match!']).map((step, i) => (
              <React.Fragment key={i}>
                {i > 0 && <span className="text-slate-500 font-bold">=</span>}
                <span
                  className={`font-mono font-black text-xs px-2.5 py-0.5 rounded-lg border ${
                    checked && isCorrect
                      ? 'bg-emerald-950/80 border-emerald-400/50 text-emerald-300'
                      : 'bg-white/5 border-white/15 text-amber-200'
                  }`}
                >
                  {step}
                </span>
              </React.Fragment>
            ))}
          </div>

          <div className="flex items-center gap-2 ml-auto">
            {!(checked && isCorrect) ? (
              <button
                onClick={handleCheck}
                disabled={!selectedId}
                className="btn-gold font-display font-black text-xs py-1.5 px-5 rounded-full cursor-pointer disabled:opacity-40"
              >
                Update Scoreboard ✓
              </button>
            ) : roundIdx < CHALLENGES.length - 1 ? (
              <button
                onClick={() => goRound(roundIdx + 1)}
                className="btn-gold font-display font-black text-xs py-1.5 px-5 rounded-full cursor-pointer"
              >
                Next Stall →
              </button>
            ) : null}

            {allSolved && (
              <button
                onClick={() => {
                  playCorrectChime();
                  onComplete?.(3);
                }}
                className="btn-gold font-display font-black text-xs py-1.5 px-5 rounded-full shadow-lg hover:scale-105 transition cursor-pointer"
              >
                Complete Station B ✓
              </button>
            )}
          </div>
        </div>

        {checked && (
          <div
            className={`text-xs font-extrabold px-3 py-1.5 rounded-xl border ${
              isCorrect
                ? 'bg-emerald-950/80 border-emerald-400/50 text-emerald-300'
                : 'bg-rose-950/80 border-rose-400/50 text-rose-300'
            }`}
          >
            {isCorrect
              ? `✓ ${challenge.explanation}`
              : 'Not quite! Convert the clue to a fraction out of 100 first, then pick the matching stall visual.'}
          </div>
        )}
      </div>
    </div>
  );
}
