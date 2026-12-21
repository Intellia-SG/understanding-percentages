// src/features/simulate/SimulatePhase.jsx
import React, { useState, useEffect } from 'react';
import FloatingSymbols from '../../components/FloatingSymbols.jsx';
import StationA_FoodAndBakery from './simulations/StationA_FoodAndBakery.jsx';
import StationB_MeasureAndGarden from './simulations/StationB_MeasureAndGarden.jsx';
import StationC_PosterAudit from './simulations/StationC_PosterAudit.jsx';
import { simulationStationNarration, say } from '../../utils/narration.js';
import { sounds } from '../../utils/audio.js';

const STATIONS = [
  {
    id: 0,
    letter: 'A',
    icon: '🥫',
    name: 'Station A: Food & Bake Selector',
    sub: 'Pick items from scenes & convert to %',
    Comp: StationA_FoodAndBakery,
  },
  {
    id: 1,
    letter: 'B',
    icon: '🍋',
    name: 'Station B: Measure & Garden Lab',
    sub: 'Pour liquids, plant plots & 100-grids',
    Comp: StationB_MeasureAndGarden,
  },
  {
    id: 2,
    letter: 'C',
    icon: '📊',
    name: 'Station C: Fair Poster Audit',
    sub: 'Compare clubs & convert % ↔ fractions',
    Comp: StationC_PosterAudit,
  },
];

export default function SimulatePhase({
  onComplete,
  playNarration,
  stop,
  audioEnabled,
  simCompleted = [false, false, false],
  onCompleteStation,
}) {
  const [stationIdx, setStationIdx] = useState(0);

  const currentStation = STATIONS[stationIdx];
  const CurrentComp = currentStation.Comp;

  useEffect(() => {
    if (audioEnabled) {
      const segs = simulationStationNarration(stationIdx);
      if (segs.length) playNarration?.(segs);
    }
    return () => stop?.();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [stationIdx, audioEnabled]);

  const handleSelectStation = (i) => {
    sounds.click();
    stop?.();
    setStationIdx(i);
  };

  const handleStationFinished = () => {
    sounds.badge();
    onCompleteStation?.(stationIdx);
    if (stationIdx < STATIONS.length - 1) {
      setStationIdx(stationIdx + 1);
    }
  };

  const speakPrompt = (text) => {
    if (audioEnabled && text) {
      playNarration?.([say(text)]);
    }
  };

  const doneCount = simCompleted.filter(Boolean).length;

  return (
    <div className="flex-1 min-h-0 flex flex-col items-center justify-center p-2 sm:p-3 md:p-4 relative overflow-hidden select-none z-10 w-full h-full">
      <FloatingSymbols />

      {/* Main Simulation Lab Card */}
      <div className="w-full max-w-6xl h-full max-h-[calc(100dvh-var(--header-h,64px)-16px)] bg-[#160b36]/95 border-2 border-purple-400/40 rounded-3xl p-3 sm:p-4 shadow-2xl backdrop-blur-md flex flex-col items-center fade-in-up z-20 my-auto overflow-hidden">
        <div className="phase-band phase-band--simulate mb-1.5 shrink-0" />

        {/* Larger Card Header Title */}
        <h2 className="font-display font-black text-lg sm:text-2xl md:text-3xl text-white flex items-center gap-2 mb-2.5 shrink-0">
          <span className="text-2xl sm:text-3xl">🧪</span>
          <span>Fractions ↔ Percentages Lab — 3 Real-World Stations</span>
        </h2>

        {/* 2-Column Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3 sm:gap-4 w-full items-stretch flex-1 min-h-0 overflow-hidden">
          {/* Left Column: Station Sidebar Tabs & Play CTA */}
          <div className="md:col-span-4 flex flex-col justify-between gap-2.5 shrink-0 overflow-hidden">
            <div className="flex flex-col gap-2.5">
              {STATIONS.map((st, i) => {
                const isSelected = stationIdx === i;
                const isDone = simCompleted[i];

                return (
                  <button
                    key={st.id}
                    onClick={() => handleSelectStation(i)}
                    className={`p-3 sm:p-3.5 rounded-2xl border-2 flex items-center justify-between text-left transition-all duration-200 cursor-pointer ${
                      isSelected
                        ? 'border-cyan-400 bg-[#1e2852] text-white shadow-[0_0_20px_rgba(56,189,248,0.35)] scale-[1.01]'
                        : isDone
                        ? 'border-emerald-400/40 bg-emerald-950/25 text-emerald-200 hover:border-emerald-400'
                        : 'border-purple-500/25 bg-[#13082b]/80 text-slate-300 hover:border-cyan-400/50'
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div
                        className={`w-10 h-10 sm:w-11 sm:h-11 rounded-xl flex items-center justify-center text-2xl font-bold shrink-0 ${
                          isSelected ? 'bg-cyan-500/30 text-cyan-300' : 'bg-white/10 text-white'
                        }`}
                      >
                        {st.icon}
                      </div>
                      <div className="min-w-0">
                        <p className="font-display font-black text-sm sm:text-base leading-snug truncate">
                          {st.name}
                        </p>
                        <p className="text-xs sm:text-sm font-bold text-slate-300 mt-0.5 truncate">
                          {st.sub}
                        </p>
                      </div>
                    </div>
                    <span className="text-lg sm:text-xl shrink-0 ml-2">
                      {isDone ? '✅' : '🔓'}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Bottom Left CTA Button */}
            <div className="flex flex-col gap-1.5 mt-auto pt-1">
              <button
                onClick={() => {
                  sounds.click();
                  stop?.();
                  onComplete?.();
                }}
                className="btn-gold font-display font-black text-sm sm:text-base py-3 px-5 shadow-[0_0_22px_rgba(250,204,21,0.55)] hover:scale-[1.02] transition w-full flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Go to Play Phase!</span>
                <span>→</span>
              </button>
              <span className="text-xs sm:text-sm text-emerald-300 font-extrabold text-center leading-tight">
                {doneCount === 3
                  ? '✓ All 3 Stations Mastered! Ready to Play!'
                  : `✓ ${doneCount}/3 Stations Solved · Play Unlocked!`}
              </span>
            </div>
          </div>

          {/* Right Column: Interactive Station Workspace */}
          <div className="md:col-span-8 bg-[#13092e]/95 border-2 border-purple-400/35 rounded-3xl p-3 sm:p-4 flex flex-col justify-between shadow-inner flex-1 min-h-0 overflow-hidden">
            <div className="flex flex-col flex-1 min-h-0 justify-between overflow-hidden">
              {/* Station Workspace Header */}
              <div className="flex items-center justify-between border-b border-white/15 pb-2 mb-2 shrink-0 gap-2">
                <h3 className="font-display font-black text-base sm:text-xl text-cyan-300 flex items-center gap-2 truncate">
                  <span className="text-xl sm:text-2xl">{currentStation.icon}</span>
                  <span className="truncate">{currentStation.name}</span>
                </h3>
                <span className="font-display font-black text-xs sm:text-sm text-slate-100 bg-white/10 px-3 py-1 rounded-full border border-white/15 shrink-0">
                  Section {currentStation.letter} ({stationIdx + 1} of 3)
                </span>
              </div>

              {/* Interactive Station Component */}
              <div className="flex-1 min-h-0 flex flex-col overflow-hidden">
                <CurrentComp
                  key={stationIdx}
                  onComplete={handleStationFinished}
                  onNarrate={speakPrompt}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
