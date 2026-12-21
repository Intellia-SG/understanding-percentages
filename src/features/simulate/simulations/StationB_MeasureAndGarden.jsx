// src/features/simulate/simulations/StationB_MeasureAndGarden.jsx
import React, { useState } from 'react';
import gardenScene from '../../../assets/sim/garden_scene.jpg';
import { sounds } from '../../../utils/audio.js';

const SCENARIOS = [
  {
    id: 'pitcher',
    label: '1. Lemonade Jug',
    badge: 'Scenario 1 of 3',
    title: 'Pour 3/4 (750 mL) of the 1,000 mL Lemonade Pitcher',
    prompt: 'Use the pour buttons to fill 750 mL out of 1,000 mL, then match its percentage!',
    spokenPrompt: 'Use the pour buttons to fill 750 milliliters out of 1,000, then match its percentage!',
    question: '750 mL out of 1,000 mL is 3/4 of the pitcher. What percent is filled?',
    options: ['65%', '75%', '80%', '34%'],
    correct: '75%',
    explain: '750 ÷ 1,000 × 100 = 75% (same as 3 ÷ 4 × 100 = 75%).',
    spokenExplain: '750 divided by 1,000 times 100 equals 75 percent!',
  },
  {
    id: 'garden',
    label: '2. School Garden',
    badge: 'Scenario 2 of 3',
    title: 'Plant 16 out of 25 Plots on the Garden Bed',
    prompt: 'Tap soil plots directly on the garden image to plant 16 sunflowers!',
    spokenPrompt: 'Tap soil plots directly on the garden image to plant 16 sunflowers!',
    question: '16 out of 25 plots have sunflowers. Using ×4 to make 100, what percent is planted?',
    options: ['56%', '64%', '72%', '16%'],
    correct: '64%',
    explain: '16/25 × 4/4 = 64/100 = 64%!',
    spokenExplain: '16 twenty-fifths times 4 equals 64 hundredths, or 64 percent!',
  },
  {
    id: 'battery',
    label: '3. Tablet Charger',
    badge: 'Scenario 3 of 3',
    title: 'Charge the Classroom Tablet to 85% (17/20)',
    prompt: 'Adjust the charger to 17 out of 20 energy bars (85%), then answer the check!',
    spokenPrompt: 'Adjust the charger to 17 out of 20 energy bars, 85 percent, then answer the check!',
    question: '17 out of 20 bars (85%) are charged. What percent is STILL EMPTY?',
    options: ['15%', '20%', '25%', '3%'],
    correct: '15%',
    explain: '3 out of 20 bars are empty: 3/20 × 5/5 = 15/100 = 15%!',
    spokenExplain: '3 twentieths are empty, which equals 15 percent!',
  },
];

export default function StationB_MeasureAndGarden({ onComplete, onNarrate }) {
  const [idx, setIdx] = useState(0);
  const [ml, setMl] = useState(250);
  const [plots, setPlots] = useState(new Set([0, 1, 2, 3, 4, 5, 6, 7, 8, 9]));
  const [bars, setBars] = useState(10);
  const [answer, setAnswer] = useState(null);
  const [solved, setSolved] = useState([false, false, false]);

  const sc = SCENARIOS[idx];

  let currentPct = 0;
  let fracText = '';
  let bridgeText = '';
  let targetReady = false;

  if (sc.id === 'pitcher') {
    currentPct = Math.round((ml / 1000) * 100);
    fracText = `${ml}/1000`;
    bridgeText = `${ml} ÷ 1000 × 100 = ${currentPct}%`;
    targetReady = ml === 750;
  } else if (sc.id === 'garden') {
    currentPct = plots.size * 4;
    fracText = `${plots.size}/25`;
    bridgeText = `${plots.size}/25 × 4/4 = ${currentPct}/100`;
    targetReady = plots.size === 16;
  } else {
    currentPct = bars * 5;
    fracText = `${bars}/20`;
    bridgeText = `${bars}/20 × 5/5 = ${currentPct}/100`;
    targetReady = bars === 17;
  }

  const switchScenario = (nextIdx) => {
    sounds.click();
    setIdx(nextIdx);
    setAnswer(null);
    onNarrate?.(SCENARIOS[nextIdx].spokenPrompt || SCENARIOS[nextIdx].prompt);
  };

  const togglePlot = (pIdx) => {
    sounds.click();
    setAnswer(null);
    setPlots((prev) => {
      const next = new Set(prev);
      if (next.has(pIdx)) next.delete(pIdx);
      else next.add(pIdx);
      return next;
    });
  };

  const handleAnswer = (opt) => {
    if (!targetReady) return;
    sounds.click();
    setAnswer(opt);
    if (opt === sc.correct) {
      sounds.correct();
      setSolved((prev) => {
        const next = [...prev];
        next[idx] = true;
        return next;
      });
      onNarrate?.(sc.spokenExplain || sc.explain);
    } else {
      sounds.wrong();
      onNarrate?.('Not quite! Check the live measurement math box.');
    }
  };

  const allSolved = solved.every(Boolean);

  return (
    <div className="w-full h-full flex flex-col justify-between gap-2.5 text-white select-none overflow-y-auto pr-0.5">
      {/* Top Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-2 bg-[#120728]/95 border border-purple-400/30 rounded-2xl px-3 py-2 shrink-0">
        <div className="flex items-center gap-2 flex-wrap">
          {SCENARIOS.map((s, i) => (
            <button
              key={s.id}
              onClick={() => switchScenario(i)}
              className={`px-3 py-1.5 rounded-xl text-sm font-display font-black transition cursor-pointer border ${
                i === idx
                  ? 'bg-cyan-500/25 border-cyan-400 text-cyan-200'
                  : solved[i]
                  ? 'bg-emerald-950/60 border-emerald-400/50 text-emerald-300'
                  : 'bg-white/5 border-white/15 text-slate-200 hover:bg-white/10'
              }`}
            >
              {solved[i] ? '✅ ' : ''}{s.label}
            </button>
          ))}
        </div>
        <span className="text-xs sm:text-sm font-mono font-black text-amber-300 bg-amber-400/15 px-3 py-1 rounded-full border border-amber-400/40">
          {sc.badge}
        </span>
      </div>

      {/* Main Split Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 flex-1 min-h-0">
        {/* Left Interactive Visual (7 cols) */}
        <div className="lg:col-span-7 bg-[#120728]/95 border border-purple-400/35 rounded-2xl p-3 flex flex-col justify-between gap-2 relative overflow-hidden">
          <div className="text-sm sm:text-base font-extrabold text-amber-200 bg-black/35 px-3 py-1.5 rounded-xl border border-white/10">
            {sc.prompt}
          </div>

          {sc.id === 'pitcher' && (
            <div className="flex items-center justify-around gap-3 flex-1 min-h-0 py-1">
              <div className="flex flex-col items-center gap-2">
                <svg viewBox="0 0 180 185" className="w-36 h-36 sm:w-44 sm:h-44 drop-shadow-xl">
                  <path d="M 135 45 C 165 45, 165 130, 135 130" fill="none" stroke="#94a3b8" strokeWidth="8" strokeLinecap="round" />
                  <defs>
                    <clipPath id="jugClip">
                      <rect x="38" y="25" width="96" height="140" rx="12" />
                    </clipPath>
                  </defs>
                  <rect x="38" y="25" width="96" height="140" rx="12" fill="rgba(255,255,255,0.08)" stroke="#e2e8f0" strokeWidth="3" />
                  <g clipPath="url(#jugClip)">
                    <rect
                      x="38"
                      y={165 - (ml / 1000) * 140}
                      width="96"
                      height={(ml / 1000) * 140}
                      fill="#facc15"
                      opacity="0.85"
                    />
                    {ml > 0 && (
                      <ellipse cx="86" cy={165 - (ml / 1000) * 140} rx="48" ry="4" fill="#fef08a" />
                    )}
                  </g>
                  {[
                    { v: 1000, label: '1000 mL' },
                    { v: 750,  label: '750 mL' },
                    { v: 500,  label: '500 mL' },
                    { v: 250,  label: '250 mL' },
                  ].map((t) => {
                    const y = 165 - (t.v / 1000) * 140;
                    return (
                      <g key={t.v}>
                        <line x1="40" y1={y} x2="62" y2={y} stroke="#ffffff" strokeWidth="2" />
                        <text x="66" y={y + 4} fill="#ffffff" fontSize="11" fontWeight="800" fontFamily="monospace">
                          {t.label}
                        </text>
                      </g>
                    );
                  })}
                </svg>
                <div className="flex items-center gap-2 flex-wrap justify-center">
                  <button
                    onClick={() => { sounds.click(); setAnswer(null); setMl((v) => Math.max(0, v - 100)); }}
                    className="px-3 py-1.5 rounded-xl bg-rose-500/20 border border-rose-400/50 text-rose-200 text-sm font-black cursor-pointer hover:bg-rose-500/30"
                  >
                    −100 mL
                  </button>
                  <button
                    onClick={() => { sounds.click(); setAnswer(null); setMl((v) => Math.min(1000, v + 100)); }}
                    className="px-3 py-1.5 rounded-xl bg-cyan-500/20 border border-cyan-400/50 text-cyan-200 text-sm font-black cursor-pointer hover:bg-cyan-500/30"
                  >
                    +100 mL
                  </button>
                  <button
                    onClick={() => { sounds.click(); setAnswer(null); setMl((v) => Math.min(1000, v + 250)); }}
                    className="px-3 py-1.5 rounded-xl bg-amber-500/25 border border-amber-400/60 text-amber-200 text-sm font-black cursor-pointer hover:bg-amber-500/35"
                  >
                    +250 mL
                  </button>
                </div>
              </div>

              <div className="flex flex-col items-center gap-1.5 bg-[#0b041c] p-3 rounded-2xl border border-white/15">
                <span className="text-xs font-bold text-slate-200 uppercase">100-Square Grid</span>
                <div className="grid grid-cols-10 gap-0.5">
                  {Array.from({ length: 100 }, (_, i) => (
                    <div
                      key={i}
                      className={`w-3 h-3 rounded-[2px] ${i < currentPct ? 'bg-amber-400' : 'bg-white/10'}`}
                    />
                  ))}
                </div>
                <span className="text-sm font-mono font-black text-amber-300 mt-1">
                  {currentPct} / 100 = {currentPct}%
                </span>
              </div>
            </div>
          )}

          {sc.id === 'garden' && (
            <div className="relative flex-1 min-h-[200px] rounded-xl overflow-hidden border border-emerald-400/40 flex flex-col items-center justify-center p-2">
              <img src={gardenScene} alt="Community garden bed" className="absolute inset-0 w-full h-full object-cover" />
              <div className="relative z-10 grid grid-cols-5 gap-1.5 bg-[#3b2313]/80 p-2.5 rounded-2xl border-2 border-amber-700/70 shadow-xl">
                {Array.from({ length: 25 }, (_, i) => {
                  const planted = plots.has(i);
                  return (
                    <button
                      key={i}
                      onClick={() => togglePlot(i)}
                      aria-label={`Garden plot ${i + 1}`}
                      className={`w-11 h-9 sm:w-12 sm:h-10 rounded-lg flex items-center justify-center text-lg sm:text-xl transition cursor-pointer border ${
                        planted
                          ? 'bg-emerald-700/90 border-emerald-300 shadow-md scale-[1.03]'
                          : 'bg-[#2a170c]/85 border-amber-800/60 hover:border-emerald-300/60 text-white/40 text-sm'
                      }`}
                    >
                      {planted ? '🌻' : '·'}
                    </button>
                  );
                })}
              </div>
              <div className="relative z-10 mt-2 bg-[#0b041c]/90 px-3.5 py-1 rounded-full text-sm font-mono font-black text-emerald-300 border border-emerald-400/40">
                Planted: {plots.size} / 25 plots ({currentPct}%)
              </div>
            </div>
          )}

          {sc.id === 'battery' && (
            <div className="flex flex-col items-center justify-center gap-3 flex-1 py-2">
              <div className="flex items-center gap-1.5">
                <div className="bg-[#0b041c] border-4 border-slate-300 rounded-2xl p-2 flex items-center gap-1 shadow-xl">
                  {Array.from({ length: 20 }, (_, i) => (
                    <div
                      key={i}
                      className={`w-3 sm:w-3.5 h-14 sm:h-16 rounded-sm transition-all ${
                        i < bars
                          ? currentPct >= 80
                            ? 'bg-emerald-400 shadow-[0_0_8px_#4ade80]'
                            : 'bg-amber-400'
                          : 'bg-white/10'
                      }`}
                    />
                  ))}
                </div>
                <div className="w-2.5 h-8 bg-slate-300 rounded-r-md" />
              </div>

              <div className="flex items-center gap-2 flex-wrap justify-center">
                <button
                  onClick={() => { sounds.click(); setAnswer(null); setBars((b) => Math.max(0, b - 1)); }}
                  className="px-3.5 py-1.5 rounded-xl bg-rose-500/20 border border-rose-400/50 text-rose-200 text-sm font-black cursor-pointer"
                >
                  −1 bar (−5%)
                </button>
                <button
                  onClick={() => { sounds.click(); setAnswer(null); setBars((b) => Math.min(20, b + 1)); }}
                  className="px-3.5 py-1.5 rounded-xl bg-emerald-500/20 border border-emerald-400/50 text-emerald-200 text-sm font-black cursor-pointer"
                >
                  +1 bar (+5%)
                </button>
                <button
                  onClick={() => { sounds.click(); setAnswer(null); setBars((b) => Math.min(20, b + 5)); }}
                  className="px-3.5 py-1.5 rounded-xl bg-cyan-500/20 border border-cyan-400/50 text-cyan-200 text-sm font-black cursor-pointer"
                >
                  +5 bars (+25%)
                </button>
              </div>
            </div>
          )}

          <div className={`text-sm font-bold px-3 py-1.5 rounded-xl text-center border ${
            targetReady
              ? 'bg-emerald-950/90 border-emerald-400/70 text-emerald-200'
              : 'bg-[#0b041c] border-white/15 text-slate-200'
          }`}>
            {targetReady
              ? '✓ Target reached! Answer the verification check on the right.'
              : `Current: ${fracText} (${currentPct}%) — adjust to match the prompt above!`}
          </div>
        </div>

        {/* Right: Math Inspector & Quiz Check (5 cols) */}
        <div className="lg:col-span-5 bg-[#120728]/95 border border-purple-400/35 rounded-2xl p-3 flex flex-col justify-between gap-2.5">
          <div className="bg-[#0b041c] border border-white/15 rounded-xl p-3 flex flex-col gap-1.5">
            <span className="text-xs sm:text-sm font-display font-black text-cyan-300 uppercase">
              Live Measurement Math
            </span>
            <div className="flex items-center justify-between font-mono font-black text-lg sm:text-xl">
              <span className="text-amber-300">{fracText}</span>
              <span className="text-white/40">=</span>
              <span className="text-emerald-300">{currentPct}%</span>
            </div>
            <p className="text-sm font-mono font-bold text-slate-200">{bridgeText}</p>
          </div>

          <div className="flex flex-col gap-2 flex-1 justify-center">
            <h4 className="font-display font-extrabold text-sm sm:text-base text-amber-300 leading-snug">
              {sc.question}
            </h4>
            <div className="grid grid-cols-2 gap-2.5">
              {sc.options.map((opt) => {
                const picked = answer === opt;
                const ok = opt === sc.correct;
                return (
                  <button
                    key={opt}
                    disabled={!targetReady}
                    onClick={() => handleAnswer(opt)}
                    className={`py-2.5 px-3 rounded-xl border text-center font-display font-black text-base transition cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed ${
                      picked
                        ? ok
                          ? 'bg-emerald-950/90 border-emerald-400 text-emerald-200 ring-2 ring-emerald-400'
                          : 'bg-rose-950/90 border-rose-400 text-rose-200 ring-2 ring-rose-400'
                        : 'bg-white/5 hover:bg-white/10 border-white/15 text-white'
                    }`}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>
            {answer && (
              <p className={`text-xs sm:text-sm font-bold text-center px-3 py-1.5 rounded-xl ${
                answer === sc.correct ? 'text-emerald-300 bg-emerald-950/60' : 'text-rose-300 bg-rose-950/60'
              }`}>
                {answer === sc.correct ? `✓ ${sc.explain}` : 'Not quite — check the live math box above!'}
              </p>
            )}
          </div>

          {solved[idx] && (
            <div className="flex items-center justify-between bg-emerald-950/90 border border-emerald-400/70 rounded-xl px-3.5 py-2 fade-in-up">
              <span className="text-sm font-black text-emerald-300">
                {allSolved ? 'All 3 labs complete!' : 'Scenario verified!'}
              </span>
              {idx < SCENARIOS.length - 1 && !allSolved ? (
                <button
                  onClick={() => switchScenario(idx + 1)}
                  className="btn-gold text-sm py-1.5 px-4 rounded-full cursor-pointer"
                >
                  Next Lab →
                </button>
              ) : (
                <button
                  onClick={() => onComplete?.(3)}
                  className="btn-gold text-sm py-1.5 px-4 rounded-full cursor-pointer"
                >
                  Complete Station B ✓
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
