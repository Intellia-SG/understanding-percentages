// src/features/simulate/SimulatePhase.jsx
import React, { useState, useEffect } from 'react';
import { FloatingSymbols } from '../../components/FloatingSymbols.jsx';
import { narrate, stopNarration, playClickSound } from '../../utils/audio.js';
import StationABoothPicker from './simulations/StationABoothPicker.jsx';
import StationBScoreboardLab from './simulations/StationBScoreboardLab.jsx';
import StationCCashRegister from './simulations/StationCCashRegister.jsx';

const STATIONS = [
  {
    id: 0,
    letter: 'A',
    icon: '🎪',
    name: 'Station A: Fair Booth Picker',
    sub: 'Select stickers, cupcakes & bookmarks by %',
    Comp: StationABoothPicker,
  },
  {
    id: 1,
    letter: 'B',
    icon: '⚖️',
    name: 'Station B: Fair Scoreboard Lab',
    sub: 'Match fractions, decimals & percents',
    Comp: StationBScoreboardLab,
  },
  {
    id: 2,
    letter: 'C',
    icon: '🏷️',
    name: 'Station C: Fair Cash Register',
    sub: 'Solve real-world flash sale discounts',
    Comp: StationCCashRegister,
  },
];

export default function SimulatePhase({
  muted = false,
  onComplete,
  simCompleted = [false, false, false],
  onCompleteStation,
}) {
  const [stationIdx, setStationIdx] = useState(0);

  const currentStation = STATIONS[stationIdx];
  const CurrentComp = currentStation.Comp;

  useEffect(() => {
    if (!muted) {
      narrate(`Welcome to ${currentStation.name}. ${currentStation.sub}.`, true);
    }
    return () => stopNarration();
  }, [stationIdx, muted, currentStation]);

  const handleStationFinished = () => {
    if (onCompleteStation) {
      onCompleteStation(stationIdx);
    }
    if (stationIdx < STATIONS.length - 1) {
      setStationIdx(stationIdx + 1);
    }
  };

  const handleSelectStation = (i) => {
    playClickSound();
    stopNarration();
    setStationIdx(i);
  };

  const doneCount = simCompleted.filter(Boolean).length;

  return (
    <div className="flex-1 min-h-0 flex flex-col items-center justify-center p-2 sm:p-3 md:p-4 relative overflow-hidden select-none z-10 w-full h-full">
      <FloatingSymbols />

      {/* Main Simulation Stations Card — Matching reference zip layout */}
      <div className="w-full max-w-6xl h-full max-h-[calc(100dvh-var(--header-h,56px)-16px)] sim-card bg-[#160b36]/95 border-2 border-purple-400/40 rounded-3xl p-3 sm:p-4 shadow-2xl backdrop-blur-md flex flex-col items-center fade-in-up z-20 my-auto overflow-y-auto md:overflow-hidden">
        <div className="sim-accent w-20 h-1.5 bg-cyan-400 rounded-full mb-1.5 shadow-[0_0_16px_rgba(56,189,248,0.85)] shrink-0" />

        <h2 className="sim-title font-display font-black text-lg sm:text-xl md:text-2xl text-white flex items-center gap-2 mb-2 shrink-0 text-center">
          <span className="text-xl sm:text-2xl">🧪</span>
          <span>School Fair Percent Lab — 3 Stations (A, B, C)</span>
        </h2>

        {/* 2-Column Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3 sm:gap-4 w-full items-stretch flex-1 min-h-0 overflow-y-auto md:overflow-hidden">
          {/* Left Column: 3 Station Tabs (A, B, C) & Practice CTA */}
          <div className="md:col-span-4 flex flex-col justify-between gap-2 shrink-0 overflow-hidden">
            <div className="flex flex-col gap-2">
              {STATIONS.map((st, i) => {
                const isSelected = stationIdx === i;
                const isDone = simCompleted[i];

                return (
                  <button
                    key={st.id}
                    onClick={() => handleSelectStation(i)}
                    className={`p-2.5 sm:p-3 rounded-2xl border-2 flex items-center justify-between text-left transition-all duration-200 cursor-pointer ${
                      isSelected
                        ? 'border-cyan-400 bg-[#1e2852] text-white shadow-[0_0_20px_rgba(56,189,248,0.35)] scale-[1.01]'
                        : isDone
                        ? 'border-emerald-400/40 bg-emerald-950/20 text-emerald-200 hover:border-emerald-400'
                        : 'border-purple-500/25 bg-[#13082b]/80 text-slate-300 hover:border-cyan-400/50'
                    }`}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div
                        className={`w-9 h-9 sm:w-10 sm:h-10 rounded-xl flex items-center justify-center text-xl font-bold shrink-0 ${
                          isSelected ? 'bg-cyan-500/30 text-cyan-300' : 'bg-white/10 text-white'
                        }`}
                      >
                        {st.icon}
                      </div>
                      <div className="min-w-0">
                        <p className="font-display font-black text-xs sm:text-sm leading-tight truncate">
                          {st.name}
                        </p>
                        <p className="text-[10px] sm:text-[11px] font-extrabold text-slate-300 mt-0.5 truncate">
                          {st.sub}
                        </p>
                      </div>
                    </div>
                    <span className="text-base sm:text-lg shrink-0 ml-1.5">
                      {isDone ? '✅' : '🔓'}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="flex flex-col gap-1 mt-auto pt-1">
              <button
                onClick={() => {
                  playClickSound();
                  onComplete?.();
                }}
                className="btn-gold font-display font-black text-xs sm:text-sm py-2.5 px-5 shadow-[0_0_22px_rgba(250,204,21,0.65)] hover:scale-105 transition w-full flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Go to Practice Phase!</span>
                <span>→</span>
              </button>
              <span className="text-[10px] text-emerald-300 font-extrabold text-center leading-tight">
                {doneCount === 3
                  ? '✓ All 3 Stations (A, B, C) Completed!'
                  : `✓ Practice Unlocked! (${doneCount}/3 stations completed)`}
              </span>
            </div>
          </div>

          {/* Right Column: Interactive Station Workspace */}
          <div className="sim-right md:col-span-8 bg-[#13092e]/95 border-2 border-purple-400/35 rounded-3xl p-3 sm:p-4 flex flex-col justify-between shadow-inner flex-1 min-h-[380px] md:min-h-0 overflow-hidden">
            <div className="flex flex-col flex-1 min-h-0 justify-between overflow-hidden">
              <div className="sim-head flex items-center justify-between border-b border-white/15 pb-1.5 mb-1.5 shrink-0 gap-2">
                <h3 className="font-display font-black text-sm sm:text-base md:text-lg text-cyan-300 flex items-center gap-2 truncate">
                  <span className="text-xl sm:text-2xl">{currentStation.icon}</span>
                  <span className="truncate">{currentStation.name}</span>
                </h3>
                <span className="font-display font-black text-[11px] text-slate-200 bg-white/10 px-2.5 py-0.5 rounded-full border border-white/15 shrink-0">
                  Section {currentStation.letter} · {stationIdx + 1} of 3
                </span>
              </div>

              <div className="sim-body flex-1 min-h-0 flex flex-col overflow-y-auto">
                <CurrentComp
                  key={stationIdx}
                  onComplete={handleStationFinished}
                  audioEnabled={!muted}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
