// src/features/simulate/simulations/StationA_FoodAndBakery.jsx
import React, { useState } from 'react';
import pantryScene from '../../../assets/sim/pantry_scene.jpg';
import bakeryScene from '../../../assets/sim/bakery_scene.jpg';
import { sounds } from '../../../utils/audio.js';

const CUPCAKES = [
  { id: 0, flavor: 'strawberry', label: 'Strawberry', emoji: '🍓', bg: 'from-pink-400 to-rose-500', border: 'border-pink-300' },
  { id: 1, flavor: 'chocolate',  label: 'Chocolate',  emoji: '🍫', bg: 'from-amber-700 to-stone-800', border: 'border-amber-600' },
  { id: 2, flavor: 'strawberry', label: 'Strawberry', emoji: '🍓', bg: 'from-pink-400 to-rose-500', border: 'border-pink-300' },
  { id: 3, flavor: 'vanilla',    label: 'Vanilla',    emoji: '🍦', bg: 'from-amber-100 to-yellow-200', border: 'border-yellow-200' },
  { id: 4, flavor: 'blueberry',  label: 'Blueberry',  emoji: '🫐', bg: 'from-sky-400 to-indigo-500', border: 'border-sky-300' },

  { id: 5, flavor: 'chocolate',  label: 'Chocolate',  emoji: '🍫', bg: 'from-amber-700 to-stone-800', border: 'border-amber-600' },
  { id: 6, flavor: 'strawberry', label: 'Strawberry', emoji: '🍓', bg: 'from-pink-400 to-rose-500', border: 'border-pink-300' },
  { id: 7, flavor: 'vanilla',    label: 'Vanilla',    emoji: '🍦', bg: 'from-amber-100 to-yellow-200', border: 'border-yellow-200' },
  { id: 8, flavor: 'blueberry',  label: 'Blueberry',  emoji: '🫐', bg: 'from-sky-400 to-indigo-500', border: 'border-sky-300' },
  { id: 9, flavor: 'strawberry', label: 'Strawberry', emoji: '🍓', bg: 'from-pink-400 to-rose-500', border: 'border-pink-300' },

  { id: 10, flavor: 'blueberry', label: 'Blueberry',  emoji: '🫐', bg: 'from-sky-400 to-indigo-500', border: 'border-sky-300' },
  { id: 11, flavor: 'strawberry',label: 'Strawberry', emoji: '🍓', bg: 'from-pink-400 to-rose-500', border: 'border-pink-300' },
  { id: 12, flavor: 'chocolate', label: 'Chocolate',  emoji: '🍫', bg: 'from-amber-700 to-stone-800', border: 'border-amber-600' },
  { id: 13, flavor: 'vanilla',   label: 'Vanilla',    emoji: '🍦', bg: 'from-amber-100 to-yellow-200', border: 'border-yellow-200' },
  { id: 14, flavor: 'chocolate', label: 'Chocolate',  emoji: '🍫', bg: 'from-amber-700 to-stone-800', border: 'border-amber-600' },

  { id: 15, flavor: 'vanilla',   label: 'Vanilla',    emoji: '🍦', bg: 'from-amber-100 to-yellow-200', border: 'border-yellow-200' },
  { id: 16, flavor: 'blueberry', label: 'Blueberry',  emoji: '🫐', bg: 'from-sky-400 to-indigo-500', border: 'border-sky-300' },
  { id: 17, flavor: 'strawberry',label: 'Strawberry', emoji: '🍓', bg: 'from-pink-400 to-rose-500', border: 'border-pink-300' },
  { id: 18, flavor: 'chocolate', label: 'Chocolate',  emoji: '🍫', bg: 'from-amber-700 to-stone-800', border: 'border-amber-600' },
  { id: 19, flavor: 'blueberry', label: 'Blueberry',  emoji: '🫐', bg: 'from-sky-400 to-indigo-500', border: 'border-sky-300' },
];

const JUICE_BOTTLES = [
  { id: 0, flavor: 'mango', label: 'Mango', emoji: '🥭', bg: 'from-amber-400 to-orange-500' },
  { id: 1, flavor: 'mango', label: 'Mango', emoji: '🥭', bg: 'from-amber-400 to-orange-500' },
  { id: 2, flavor: 'berry', label: 'Berry', emoji: '🍇', bg: 'from-purple-500 to-fuchsia-600' },
  { id: 3, flavor: 'mango', label: 'Mango', emoji: '🥭', bg: 'from-amber-400 to-orange-500' },
  { id: 4, flavor: 'mango', label: 'Mango', emoji: '🥭', bg: 'from-amber-400 to-orange-500' },
  { id: 5, flavor: 'berry', label: 'Berry', emoji: '🍇', bg: 'from-purple-500 to-fuchsia-600' },
  { id: 6, flavor: 'mango', label: 'Mango', emoji: '🥭', bg: 'from-amber-400 to-orange-500' },
  { id: 7, flavor: 'mango', label: 'Mango', emoji: '🥭', bg: 'from-amber-400 to-orange-500' },
  { id: 8, flavor: 'berry', label: 'Berry', emoji: '🍇', bg: 'from-purple-500 to-fuchsia-600' },
  { id: 9, flavor: 'mango', label: 'Mango', emoji: '🥭', bg: 'from-amber-400 to-orange-500' },
];

const MISSIONS = [
  {
    id: 'pantry',
    badge: 'Mission 1 of 3',
    title: 'Pack 15 of 20 Food Bank Boxes',
    instruction: 'Tap spaces on the shelf to pack 15 boxes out of 20!',
    spokenPrompt: 'Tap spaces on the shelf to pack 15 boxes out of 20!',
    total: 20,
    targetCount: 15,
    scaleFactor: 5,
    question: '15 out of 20 boxes are packed. Which calculation finds the percent?',
    options: [
      { label: '15 ÷ 20 × 100 = 75%', ok: true },
      { label: '15 + 20 = 35%', ok: false },
      { label: '20 ÷ 15 × 100 = 60%', ok: false },
      { label: '15 × 4 = 60%', ok: false },
    ],
  },
  {
    id: 'bakery',
    badge: 'Mission 2 of 3',
    title: 'Select All Strawberry Cupcakes',
    instruction: 'Tap all 6 Strawberry (🍓) cupcakes on the 20-cupcake tray!',
    spokenPrompt: 'Tap all 6 Strawberry cupcakes on the 20-cupcake tray!',
    total: 20,
    targetCount: 6,
    scaleFactor: 5,
    question: '6 out of 20 cupcakes are Strawberry. What percent is Strawberry?',
    options: [
      { label: '30% (6/20 × 5/5 = 30/100)', ok: true },
      { label: '6% (6 out of 100)', ok: false },
      { label: '20% (1/5 of the tray)', ok: false },
      { label: '60% (6 × 10 = 60)', ok: false },
    ],
  },
  {
    id: 'cooler',
    badge: 'Mission 3 of 3',
    title: 'Select All Mango Juice Bottles',
    instruction: 'Tap all 7 Mango (🥭) bottles in the 10-bottle cooler!',
    spokenPrompt: 'Tap all 7 Mango bottles in the 10-bottle cooler!',
    total: 10,
    targetCount: 7,
    scaleFactor: 10,
    question: '7 out of 10 bottles are Mango. What percent is Mango juice?',
    options: [
      { label: '70% (7/10 × 10/10 = 70/100)', ok: true },
      { label: '7% (7 ÷ 100)', ok: false },
      { label: '35% (7 × 5)', ok: false },
      { label: '77% (7 + 70)', ok: false },
    ],
  },
];

export default function StationA_FoodAndBakery({ onComplete, onNarrate }) {
  const [missionIdx, setMissionIdx] = useState(0);
  const [selectedIds, setSelectedIds] = useState(new Set([0, 1, 2, 3, 4, 5, 6, 7, 8, 9]));
  const [nudge, setNudge] = useState('');
  const [pickedOpt, setPickedOpt] = useState(null);
  const [solvedMissions, setSolvedMissions] = useState([false, false, false]);

  const mission = MISSIONS[missionIdx];
  const count = selectedIds.size;
  const pct = Math.round((count / mission.total) * 100);
  const targetReady = count === mission.targetCount && (
    mission.id === 'pantry' ||
    (mission.id === 'bakery' && [...selectedIds].every((id) => CUPCAKES[id]?.flavor === 'strawberry')) ||
    (mission.id === 'cooler' && [...selectedIds].every((id) => JUICE_BOTTLES[id]?.flavor === 'mango'))
  );

  const switchMission = (idx) => {
    sounds.click();
    setMissionIdx(idx);
    setPickedOpt(null);
    setNudge('');
    if (idx === 0) {
      setSelectedIds(new Set([0, 1, 2, 3, 4, 5, 6, 7, 8, 9]));
    } else {
      setSelectedIds(new Set());
    }
    onNarrate?.(MISSIONS[idx].spokenPrompt || MISSIONS[idx].instruction);
  };

  const toggleItem = (id, itemMeta) => {
    sounds.click();
    setPickedOpt(null);
    if (mission.id === 'bakery' && itemMeta.flavor !== 'strawberry') {
      const msg = `That one is ${itemMeta.label}! Tap only the pink Strawberry cupcakes.`;
      setNudge(msg);
      onNarrate?.(msg);
      return;
    }
    if (mission.id === 'cooler' && itemMeta.flavor !== 'mango') {
      const msg = `That bottle is ${itemMeta.label}! Tap only the golden Mango bottles.`;
      setNudge(msg);
      onNarrate?.(msg);
      return;
    }
    setNudge('');
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const handleOption = (opt, idx) => {
    if (!targetReady) return;
    sounds.click();
    setPickedOpt(idx);
    if (opt.ok) {
      sounds.correct();
      setSolvedMissions((prev) => {
        const next = [...prev];
        next[missionIdx] = true;
        return next;
      });
      onNarrate?.('Spot on! That fraction converts cleanly to a percentage!');
    } else {
      sounds.wrong();
      onNarrate?.('Not quite! Check the fraction to percent bridge above.');
    }
  };

  const allSolved = solvedMissions.every(Boolean);
  const bgImage = mission.id === 'pantry' ? pantryScene : bakeryScene;

  return (
    <div className="w-full h-full flex flex-col justify-between gap-2.5 text-white select-none overflow-y-auto pr-0.5">
      {/* Top Mission Pills + Progress */}
      <div className="flex flex-wrap items-center justify-between gap-2 bg-[#120728]/95 border border-purple-400/30 rounded-2xl px-3 py-2 shrink-0">
        <div className="flex items-center gap-2 flex-wrap">
          {MISSIONS.map((m, i) => (
            <button
              key={m.id}
              onClick={() => switchMission(i)}
              className={`px-3 py-1.5 rounded-xl text-sm font-display font-black transition cursor-pointer border ${
                i === missionIdx
                  ? 'bg-cyan-500/25 border-cyan-400 text-cyan-200'
                  : solvedMissions[i]
                  ? 'bg-emerald-950/60 border-emerald-400/50 text-emerald-300'
                  : 'bg-white/5 border-white/15 text-slate-200 hover:bg-white/10'
              }`}
            >
              {solvedMissions[i] ? '✅ ' : `${i + 1}. `}
              {m.id === 'pantry' ? 'Food Shelf' : m.id === 'bakery' ? 'Bake Tray' : 'Juice Cooler'}
            </button>
          ))}
        </div>

        <span className="text-xs sm:text-sm font-mono font-black text-amber-300 bg-amber-400/15 px-3 py-1 rounded-full border border-amber-400/40">
          {mission.badge}
        </span>
      </div>

      {/* Main Interactive Visual Scene + Live Math Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 flex-1 min-h-0">
        {/* Left: High-Quality Image Scene with Interactive Item Grid (7 cols) */}
        <div className="lg:col-span-7 relative rounded-2xl overflow-hidden border-2 border-purple-400/40 shadow-xl flex flex-col justify-between bg-[#14082c] min-h-[220px]">
          <img
            src={bgImage}
            alt={mission.title}
            className="absolute inset-0 w-full h-full object-cover opacity-85"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0b041c]/90 via-[#0b041c]/35 to-[#0b041c]/75" />

          {/* Scene Header Prompt */}
          <div className="relative z-10 px-3 pt-2.5 pb-1 flex items-center justify-between gap-2">
            <span className="bg-[#120728]/90 border border-amber-400/50 text-amber-200 text-sm sm:text-base font-extrabold px-3 py-1 rounded-xl shadow">
              {mission.instruction}
            </span>
            {mission.id === 'pantry' && (
              <button
                onClick={() => {
                  sounds.click();
                  setPickedOpt(null);
                  setSelectedIds(new Set());
                }}
                className="bg-white/15 hover:bg-white/25 text-white text-xs sm:text-sm font-bold px-3 py-1 rounded-lg border border-white/20 cursor-pointer shrink-0"
              >
                Clear
              </button>
            )}
          </div>

          {/* Clickable Item Grid Seated on the Image */}
          <div className="relative z-10 flex-1 flex items-center justify-center px-3 py-1.5">
            {mission.id === 'pantry' && (
              <div className="grid grid-cols-5 gap-2 w-full max-w-md bg-[#1a0d38]/75 backdrop-blur-sm p-2.5 rounded-2xl border border-amber-400/35">
                {Array.from({ length: 20 }, (_, i) => {
                  const packed = selectedIds.has(i);
                  return (
                    <button
                      key={i}
                      onClick={() => toggleItem(i, {})}
                      aria-label={`Box ${i + 1} ${packed ? 'packed' : 'empty'}`}
                      className={`h-10 sm:h-11 rounded-xl font-display font-black text-sm flex items-center justify-center gap-1 transition-all cursor-pointer border-2 ${
                        packed
                          ? 'bg-gradient-to-br from-amber-300 to-amber-500 text-slate-950 border-amber-100 shadow-md scale-[1.02]'
                          : 'bg-black/45 text-white/60 border-dashed border-white/35 hover:border-amber-300/80'
                      }`}
                    >
                      <span>{packed ? '📦' : '＋'}</span>
                      <span className="text-xs font-mono">{i + 1}</span>
                    </button>
                  );
                })}
              </div>
            )}

            {mission.id === 'bakery' && (
              <div className="grid grid-cols-5 gap-2 w-full max-w-md bg-[#231138]/80 backdrop-blur-sm p-2.5 rounded-2xl border border-pink-300/40 shadow-2xl">
                {CUPCAKES.map((c) => {
                  const picked = selectedIds.has(c.id);
                  return (
                    <button
                      key={c.id}
                      onClick={() => toggleItem(c.id, c)}
                      aria-label={`${c.label} cupcake`}
                      className={`h-10 sm:h-11 rounded-xl bg-gradient-to-br ${c.bg} ${c.border} border-2 flex items-center justify-center relative cursor-pointer transition-all ${
                        picked
                          ? 'ring-3 ring-amber-300 scale-105 shadow-[0_0_12px_rgba(250,204,21,0.85)]'
                          : 'opacity-90 hover:scale-105'
                      }`}
                    >
                      <span className="text-xl sm:text-2xl drop-shadow">{c.emoji}</span>
                      {picked && (
                        <span className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-emerald-400 text-slate-950 text-xs font-black flex items-center justify-center shadow">
                          ✓
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            )}

            {mission.id === 'cooler' && (
              <div className="grid grid-cols-5 gap-2.5 w-full max-w-md bg-[#112242]/80 backdrop-blur-sm p-3 rounded-2xl border border-cyan-300/40 shadow-2xl">
                {JUICE_BOTTLES.map((b) => {
                  const picked = selectedIds.has(b.id);
                  return (
                    <button
                      key={b.id}
                      onClick={() => toggleItem(b.id, b)}
                      aria-label={`${b.label} juice bottle`}
                      className={`h-14 rounded-xl bg-gradient-to-b ${b.bg} border-2 border-white/40 flex flex-col items-center justify-center relative cursor-pointer transition-all ${
                        picked
                          ? 'ring-3 ring-amber-300 scale-105 shadow-[0_0_14px_rgba(250,204,21,0.85)]'
                          : 'opacity-90 hover:scale-105'
                      }`}
                    >
                      <span className="text-xl">{b.emoji}</span>
                      <span className="text-xs font-black text-slate-950 leading-none">{b.label}</span>
                      {picked && (
                        <span className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-emerald-400 text-slate-950 text-xs font-black flex items-center justify-center shadow">
                          ✓
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Scene Footer Status */}
          <div className="relative z-10 px-3 pb-2.5">
            {nudge ? (
              <div className="bg-rose-950/95 border border-rose-400/70 text-rose-200 text-sm font-bold px-3 py-1.5 rounded-xl text-center">
                {nudge}
              </div>
            ) : (
              <div className={`text-sm font-bold px-3 py-1.5 rounded-xl text-center border ${
                targetReady
                  ? 'bg-emerald-950/90 border-emerald-400/70 text-emerald-200'
                  : 'bg-[#120728]/90 border-white/15 text-slate-200'
              }`}>
                {targetReady
                  ? `✓ Great! ${count} of ${mission.total} selected — now solve the check!`
                  : `Selected: ${count} / ${mission.targetCount} needed (out of ${mission.total} total)`}
              </div>
            )}
          </div>
        </div>

        {/* Right: Live Math Converter & Verification (5 cols) */}
        <div className="lg:col-span-5 bg-[#120728]/95 border border-purple-400/35 rounded-2xl p-3 flex flex-col justify-between gap-2.5">
          {/* Live Fraction -> Percent Breakdown */}
          <div className="bg-[#0b041c] border border-white/15 rounded-xl p-3 flex flex-col gap-2">
            <span className="text-xs sm:text-sm font-display font-black text-cyan-300 uppercase tracking-wider">
              Live Fraction → Percent Bridge
            </span>

            <div className="grid grid-cols-3 gap-2 text-center">
              <div className="bg-white/5 rounded-xl p-2 border border-white/10">
                <span className="text-xs text-slate-300 font-bold block">Fraction</span>
                <span className="font-mono font-black text-lg sm:text-xl text-amber-300">
                  {count}/{mission.total}
                </span>
              </div>
              <div className="bg-white/5 rounded-xl p-2 border border-white/10">
                <span className="text-xs text-slate-300 font-bold block">Scale ×{mission.scaleFactor}</span>
                <span className="font-mono font-black text-lg sm:text-xl text-cyan-300">
                  {pct}/100
                </span>
              </div>
              <div className="bg-white/5 rounded-xl p-2 border border-white/10">
                <span className="text-xs text-slate-300 font-bold block">Percent</span>
                <span className="font-mono font-black text-lg sm:text-xl text-emerald-300">
                  {pct}%
                </span>
              </div>
            </div>

            <div className="w-full h-3.5 bg-white/10 rounded-full overflow-hidden border border-white/15">
              <div
                style={{ width: `${pct}%` }}
                className="h-full bg-gradient-to-r from-cyan-400 to-emerald-400 transition-all duration-300"
              />
            </div>
            <div className="text-sm sm:text-base font-mono text-slate-200 text-center font-bold">
              {count} ÷ {mission.total} × 100 = <strong className="text-amber-300">{pct}%</strong>
            </div>
          </div>

          {/* Step 2 Question */}
          <div className="flex flex-col gap-2 flex-1 justify-center">
            <h4 className="font-display font-extrabold text-sm sm:text-base text-amber-300 leading-snug">
              {mission.question}
            </h4>
            <div className="grid grid-cols-1 gap-2">
              {mission.options.map((opt, idx) => {
                const isSelected = pickedOpt === idx;
                return (
                  <button
                    key={idx}
                    disabled={!targetReady}
                    onClick={() => handleOption(opt, idx)}
                    className={`px-3.5 py-2 rounded-xl border text-left text-sm sm:text-base font-bold transition cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed ${
                      isSelected
                        ? opt.ok
                          ? 'bg-emerald-950/90 border-emerald-400 text-emerald-200 ring-2 ring-emerald-400'
                          : 'bg-rose-950/90 border-rose-400 text-rose-200 ring-2 ring-rose-400'
                        : 'bg-white/5 hover:bg-white/10 border-white/15 text-slate-100'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </div>

          {solvedMissions[missionIdx] && (
            <div className="flex items-center justify-between bg-emerald-950/90 border border-emerald-400/70 rounded-xl px-3.5 py-2 fade-in-up">
              <span className="text-sm font-black text-emerald-300">
                {allSolved ? 'All 3 missions solved!' : 'Mission complete!'}
              </span>
              {missionIdx < MISSIONS.length - 1 && !allSolved ? (
                <button
                  onClick={() => switchMission(missionIdx + 1)}
                  className="btn-gold text-sm py-1.5 px-4 rounded-full cursor-pointer"
                >
                  Next Mission →
                </button>
              ) : (
                <button
                  onClick={() => onComplete?.(3)}
                  className="btn-gold text-sm py-1.5 px-4 rounded-full cursor-pointer"
                >
                  Complete Station A ✓
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
