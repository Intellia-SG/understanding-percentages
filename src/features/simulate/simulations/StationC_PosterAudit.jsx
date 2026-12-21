// src/features/simulate/simulations/StationC_PosterAudit.jsx
import React, { useState } from 'react';
import { sounds } from '../../../utils/audio.js';

const CLUBS = [
  { id: 'food',    name: 'Food Drive',   icon: '🥫', frac: '15/20', num: 15, den: 20, scale: 5,  pct: 75, opts: [65, 75, 80] },
  { id: 'art',     name: 'Art Mural',    icon: '🎨', frac: '3/5',   num: 3,  den: 5,  scale: 20, pct: 60, opts: [50, 60, 75] },
  { id: 'science', name: 'Science Fair', icon: '🔬', frac: '18/25', num: 18, den: 25, scale: 4,  pct: 72, opts: [68, 72, 82] },
];

export default function StationC_PosterAudit({ onComplete, onNarrate }) {
  const [clubAnswers, setClubAnswers] = useState({ food: null, art: null, science: null });
  const [simplifyStep, setSimplifyStep] = useState('start');
  const [simplifyMsg, setSimplifyMsg] = useState('');
  const [comparePick, setComparePick] = useState(null);

  const clubsDone = CLUBS.every((c) => clubAnswers[c.id] === c.pct);
  const reverseDone = simplifyStep === 'done';
  const allReady = clubsDone && reverseDone;
  const posterVerified = allReady && comparePick === 'science12';

  const handleClubPick = (club, val) => {
    sounds.click();
    setClubAnswers((prev) => ({ ...prev, [club.id]: val }));
    if (val === club.pct) {
      sounds.correct();
      onNarrate?.(`${club.name} is ${club.pct} percent!`);
    } else {
      sounds.wrong();
    }
  };

  const handleSimplify = (divisor) => {
    sounds.click();
    if (simplifyStep === 'start') {
      if (divisor === 20) {
        sounds.correct();
        setSimplifyStep('done');
        const msg = '40 ÷ 20 = 2 and 100 ÷ 20 = 5 → Simplest form is 2/5!';
        setSimplifyMsg(msg);
        onNarrate?.('Great job! 40 percent simplifies to 2 fifths!');
      } else if (divisor === 10) {
        setSimplifyStep('half');
        const msg = '40/100 ÷ 10 = 4/10. Divide 4 and 10 by 2 to simplify further!';
        setSimplifyMsg(msg);
        onNarrate?.('Good start! 4 tenths can still be divided by 2.');
      } else {
        sounds.wrong();
        setSimplifyMsg('Try dividing both 40 and 100 by 20 (or first by 10, then by 2)!');
      }
    } else if (simplifyStep === 'half') {
      if (divisor === 2) {
        sounds.correct();
        setSimplifyStep('done');
        setSimplifyMsg('4 ÷ 2 = 2 and 10 ÷ 2 = 5 → Simplest form is 2/5!');
        onNarrate?.('Awesome! 40 percent simplifies to 2 fifths!');
      } else {
        sounds.wrong();
        setSimplifyMsg('Almost there! Both 4 and 10 divide cleanly by 2.');
      }
    }
  };

  const handleCompare = (choice) => {
    if (!allReady) return;
    sounds.click();
    setComparePick(choice);
    if (choice === 'science12') {
      sounds.correct();
      onNarrate?.('Poster verified! Science Fair at 72 percent is ahead of Art Mural at 60 percent by 12 percent!');
    } else {
      sounds.wrong();
      onNarrate?.('Look at the bars on the poster: compare 72 percent and 60 percent.');
    }
  };

  return (
    <div className="w-full h-full flex flex-col justify-between gap-2.5 text-white select-none overflow-y-auto pr-0.5">
      {/* Step 1: Convert 3 Club Fractions -> Percentages */}
      <div className="bg-[#120728]/95 border border-purple-400/30 rounded-2xl p-3 shadow-md shrink-0">
        <div className="flex items-center justify-between mb-2 gap-2">
          <span className="font-display font-black text-sm sm:text-base text-amber-300 uppercase tracking-wide">
            Step 1: Convert Each Club&apos;s Fraction to %
          </span>
          <span className="text-xs sm:text-sm font-mono font-bold text-cyan-300 shrink-0">
            {CLUBS.filter((c) => clubAnswers[c.id] === c.pct).length} / 3 converted
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          {CLUBS.map((club) => {
            const picked = clubAnswers[club.id];
            const ok = picked === club.pct;
            return (
              <div
                key={club.id}
                className={`rounded-xl p-2.5 border flex flex-col gap-1.5 ${
                  ok ? 'bg-emerald-950/45 border-emerald-400/60' : 'bg-[#0b041c] border-white/15'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-display font-black text-sm text-white flex items-center gap-1.5">
                    <span>{club.icon}</span>
                    <span>{club.name}</span>
                  </span>
                  <span className="font-mono font-black text-sm text-amber-300 bg-amber-400/15 px-2.5 py-0.5 rounded-md">
                    {club.frac}
                  </span>
                </div>
                <span className="text-xs font-mono text-slate-300">
                  Tip: ×{club.scale} makes {club.den} → 100
                </span>
                <div className="grid grid-cols-3 gap-1.5">
                  {club.opts.map((v) => {
                    const isPicked = picked === v;
                    return (
                      <button
                        key={v}
                        onClick={() => handleClubPick(club, v)}
                        className={`py-1.5 rounded-lg font-mono font-black text-sm border cursor-pointer transition ${
                          isPicked
                            ? v === club.pct
                              ? 'bg-emerald-500/30 border-emerald-400 text-emerald-200'
                              : 'bg-rose-500/30 border-rose-400 text-rose-200'
                            : 'bg-white/5 hover:bg-white/15 border-white/15 text-slate-100'
                        }`}
                      >
                        {v}%
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Step 2: Reverse Conversion + Live Poster */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-2.5 flex-1 min-h-0">
        {/* Left: Percent -> Fraction Simplifier (5 cols) */}
        <div className="md:col-span-5 bg-[#120728]/95 border border-purple-400/30 rounded-2xl p-3 flex flex-col justify-between gap-2">
          <div>
            <span className="font-display font-black text-sm text-amber-300 uppercase block mb-1">
              Step 2: % → Simplified Fraction
            </span>
            <p className="text-sm text-slate-100 font-semibold leading-snug">
              📚 Reading Club reported <strong className="text-purple-300">40%</strong>. Simplify 40/100 to lowest terms:
            </p>
          </div>

          <div className="bg-[#0b041c] border border-white/15 rounded-xl p-2.5 text-center">
            <div className="font-mono font-black text-lg sm:text-xl text-white flex items-center justify-center gap-2">
              <span className="text-purple-300">40%</span>
              <span className="text-white/40">=</span>
              <span className="text-cyan-300">
                {simplifyStep === 'start' ? '40/100' : simplifyStep === 'half' ? '4/10' : '2/5 ✓'}
              </span>
            </div>
            {simplifyMsg && (
              <p className={`text-xs sm:text-sm font-bold mt-1 ${reverseDone ? 'text-emerald-300' : 'text-amber-200'}`}>
                {simplifyMsg}
              </p>
            )}
          </div>

          {!reverseDone && (
            <div className="grid grid-cols-3 gap-2">
              {(simplifyStep === 'start' ? [5, 10, 20] : [2, 4, 5]).map((d) => (
                <button
                  key={d}
                  onClick={() => handleSimplify(d)}
                  className="py-2 rounded-xl bg-purple-500/25 hover:bg-purple-500/40 border border-purple-400/60 font-mono font-black text-sm text-purple-100 cursor-pointer transition"
                >
                  ÷ {d}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right: Live 0-100% Hallway Progress Poster (7 cols) */}
        <div className="md:col-span-7 bg-[#120728]/95 border border-purple-400/30 rounded-2xl p-3 flex flex-col justify-between gap-2">
          <div className="flex items-center justify-between gap-2">
            <span className="font-display font-black text-sm sm:text-base text-cyan-300">
              📊 Live School Fair Progress Poster (0% – 100%)
            </span>
          </div>

          <div className="flex flex-col gap-2 bg-[#0b041c] border border-white/15 rounded-xl p-2.5">
            {[
              { name: 'Food Drive',   icon: '🥫', frac: '15/20', pct: clubAnswers.food === 75 ? 75 : 0, color: 'bg-emerald-400' },
              { name: 'Science Fair', icon: '🔬', frac: '18/25', pct: clubAnswers.science === 72 ? 72 : 0, color: 'bg-amber-400' },
              { name: 'Art Mural',    icon: '🎨', frac: '3/5',   pct: clubAnswers.art === 60 ? 60 : 0, color: 'bg-sky-400' },
              { name: 'Reading Club', icon: '📚', frac: reverseDone ? '2/5' : '40/100', pct: 40, color: 'bg-purple-400' },
            ].map((row) => (
              <div key={row.name} className="flex items-center gap-2.5 text-sm">
                <span className="w-28 font-bold text-slate-100 truncate shrink-0">
                  {row.icon} {row.name}
                </span>
                <div className="flex-1 h-3.5 bg-white/10 rounded-full overflow-hidden">
                  <div
                    style={{ width: `${row.pct}%` }}
                    className={`h-full ${row.color} transition-all duration-500 rounded-full`}
                  />
                </div>
                <span className="w-24 text-right font-mono font-black text-amber-200 shrink-0">
                  {row.pct > 0 ? `${row.pct}% (${row.frac})` : '?%'}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Step 3: Principal's Comparison Question & Complete */}
      <div className="bg-[#120728]/95 border border-purple-400/30 rounded-2xl p-3 shrink-0 flex flex-col gap-2">
        <div className="flex items-center justify-between gap-2">
          <h4 className="font-display font-extrabold text-sm sm:text-base text-amber-300">
            Step 3: Which club is ahead — Art Mural (3/5) or Science Fair (18/25) — and by how much?
          </h4>
          {posterVerified && (
            <span className="text-xs sm:text-sm font-black text-emerald-300 bg-emerald-950/80 px-2.5 py-0.5 rounded-md border border-emerald-400/50 shrink-0">
              ✓ Verified!
            </span>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          <button
            disabled={!allReady}
            onClick={() => handleCompare('science12')}
            className={`p-2.5 rounded-xl border text-left text-sm font-bold transition cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed ${
              comparePick === 'science12'
                ? 'bg-emerald-950/90 border-emerald-400 text-emerald-200 ring-2 ring-emerald-400'
                : 'bg-white/5 hover:bg-white/10 border-white/15 text-slate-100'
            }`}
          >
            Science Fair (72%) is ahead of Art Mural (60%) by 12%
          </button>

          <button
            disabled={!allReady}
            onClick={() => handleCompare('art')}
            className={`p-2.5 rounded-xl border text-left text-sm font-bold transition cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed ${
              comparePick === 'art'
                ? 'bg-rose-950/90 border-rose-400 text-rose-200 ring-2 ring-rose-400'
                : 'bg-white/5 hover:bg-white/10 border-white/15 text-slate-100'
            }`}
          >
            Art Mural (60%) is ahead of Science Fair (72%) by 12%
          </button>
        </div>

        {posterVerified && (
          <div className="flex items-center justify-between bg-emerald-950/90 border border-emerald-400/70 rounded-xl px-3.5 py-2 fade-in-up">
            <span className="text-sm font-black text-emerald-300">
              Station C Complete! Poster verified — ready for Play Phase!
            </span>
            <button
              onClick={() => onComplete?.(3)}
              className="btn-gold text-sm py-1.5 px-4 rounded-full cursor-pointer shadow-lg hover:scale-105 transition"
            >
              Complete Station C ✓
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
