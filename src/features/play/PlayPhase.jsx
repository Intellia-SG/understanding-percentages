// src/features/play/PlayPhase.jsx
import React, { useState, useCallback, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import GuidedPractice from './GuidedPractice.jsx';
import IndependentPractice from './IndependentPractice.jsx';
import TimedChallenge from './TimedChallenge.jsx';
import BossBattle from './BossBattle.jsx';
import FloatingSymbols from '../../components/FloatingSymbols.jsx';
import Button from '../../components/Button.jsx';
import { WORLDS, PLAY_MODES, BADGES, XP_REWARDS } from '../../config/worlds.config.js';
import { generateModeQuestions } from '../../core/questions/questionFactory.js';
import { calcStars } from '../../core/questions/questionBank.js';
import { sounds } from '../../utils/audio.js';
import { playMapNarration, worldCompleteNarration } from '../../utils/narration.js';

function StarRow({ stars }) {
  return (
    <div className="star-rating">
      {[0, 1, 2].map((i) => (
        <span key={i} className={i < stars ? 'star-filled' : 'star-empty'}>
          ⭐
        </span>
      ))}
    </div>
  );
}

function BadgesModal({ unlockedBadges = [], onClose }) {
  const unlockedSet = new Set(unlockedBadges);
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md fade-in-up">
      <div className="w-full max-w-2xl bg-[#160b38]/95 border-2 border-purple-400/50 rounded-3xl p-5 sm:p-6 shadow-2xl flex flex-col max-h-[85vh] overflow-hidden">
        <div className="flex items-center justify-between border-b border-white/15 pb-3 mb-3 shrink-0">
          <div className="flex items-center gap-3">
            <span className="text-3xl">🎖️</span>
            <div className="text-left">
              <h2 className="font-display font-extrabold text-lg sm:text-xl text-white">Math Badges</h2>
              <p className="text-xs text-slate-300 font-bold">
                {unlockedSet.size} of {BADGES.length} Badges Unlocked
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white font-bold flex items-center justify-center transition cursor-pointer"
          >
            ✕
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 overflow-y-auto flex-1 p-1">
          {BADGES.map((b) => {
            const isUnlocked = unlockedSet.has(b.id);
            return (
              <div
                key={b.id}
                className={`p-3 rounded-2xl border-2 flex items-center gap-3 transition-all ${
                  isUnlocked
                    ? 'border-amber-400/60 bg-[#25154c]/90 text-white shadow-md'
                    : 'border-white/10 bg-[#100726]/50 text-slate-400 opacity-65'
                }`}
              >
                <div
                  className={`w-11 h-11 rounded-xl flex items-center justify-center text-xl shrink-0 ${
                    isUnlocked ? 'bg-amber-400/20 border border-amber-400/40' : 'bg-white/5 border border-white/10'
                  }`}
                >
                  {isUnlocked ? b.icon : '🔒'}
                </div>
                <div className="text-left flex-1 min-w-0">
                  <h4 className="font-display font-extrabold text-xs sm:text-sm leading-tight truncate">{b.name}</h4>
                  <p className="text-[11px] text-slate-300 mt-0.5">{b.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default function PlayPhase({
  onComplete,
  playNarration,
  stop,
  audioEnabled,
  xp = 0,
  badges = [],
  worldProgress = {},
  onWorldFinish,
  onAnswerEvent,
}) {
  const [screen, setScreen] = useState('worlds'); // 'worlds' | 'modes' | 'playing' | 'worldComplete'
  const [selectedWorld, setSelectedWorld] = useState(null);
  const [selectedMode, setSelectedMode] = useState(null);
  const [questions, setQuestions] = useState([]);
  const [lastResult, setLastResult] = useState(null);
  const [showBadges, setShowBadges] = useState(false);

  useEffect(() => {
    if (audioEnabled && screen === 'worlds') {
      playNarration?.(playMapNarration());
    }
    return () => stop?.();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [screen, audioEnabled]);

  const totalStars = WORLDS.reduce((acc, w) => {
    const p = worldProgress[w.id];
    return acc + (p ? calcStars(p.correct, p.total) : 0);
  }, 0);

  const handleWorldSelect = (w) => {
    sounds.click();
    setSelectedWorld(w);
    setScreen('modes');
  };

  const handleModeSelect = (m) => {
    sounds.click();
    setSelectedMode(m);
    setQuestions(generateModeQuestions(selectedWorld.id, m.questionCount, { excludeHard: m.id === 'guided' }));
    setScreen('playing');
  };

  const handleGameComplete = useCallback(
    (result) => {
      setLastResult(result);
      onWorldFinish?.(selectedWorld.id, result);
      if (audioEnabled && selectedWorld && !(result.boss && !result.lost)) {
        playNarration?.(worldCompleteNarration(selectedWorld.name, result.correct, result.total));
      }
      setScreen('worldComplete');
    },
    [selectedWorld, onWorldFinish, audioEnabled, playNarration]
  );

  const renderGame = () => {
    const props = {
      questions,
      worldAccent: selectedWorld?.accent,
      onComplete: handleGameComplete,
      playNarration,
      stop,
      audioEnabled,
      onAnswerEvent,
    };
    switch (selectedMode?.id) {
      case 'guided':
        return <GuidedPractice {...props} />;
      case 'independent':
        return <IndependentPractice {...props} />;
      case 'timed':
        return <TimedChallenge {...props} />;
      case 'boss':
        return <BossBattle {...props} world={selectedWorld} />;
      default:
        return null;
    }
  };

  return (
    <div className="flex-1 min-h-0 flex flex-col items-center justify-center p-2 sm:p-4 relative overflow-hidden select-none z-10 w-full h-full">
      <FloatingSymbols />

      <div className="w-full max-w-6xl max-h-[calc(100dvh-var(--header-h,64px)-16px)] h-full bg-[#160b38]/95 border-2 border-purple-400/40 rounded-3xl p-3 sm:p-5 shadow-2xl backdrop-blur-md flex flex-col items-center text-center fade-in-up z-20 my-auto overflow-hidden">
        <div className="phase-band phase-band--play mb-2 shrink-0" />

        <AnimatePresence mode="wait">
          {screen === 'worlds' && (
            <motion.div
              key="worlds"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="w-full flex flex-col items-center flex-1 min-h-0 overflow-hidden"
            >
              {/* Header & Stats */}
              <div className="w-full flex flex-wrap items-center justify-between gap-2 mb-3 shrink-0">
                <div className="flex items-center gap-2.5 text-left">
                  <span className="text-2xl sm:text-3xl">🎮</span>
                  <div>
                    <h2 className="font-display font-black text-lg sm:text-2xl text-emerald-200 leading-tight">
                      Play Worlds — Fractions ↔ Percentages
                    </h2>
                    <p className="text-xs font-extrabold text-emerald-300">
                      Pick any of the 10 worlds and choose your challenge mode!
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 flex-wrap">
                  <button
                    onClick={() => setShowBadges(true)}
                    className="bg-[#14082c]/90 border border-purple-400/40 rounded-full px-3 py-1 flex items-center gap-1.5 shadow cursor-pointer hover:border-amber-400 transition text-xs font-display font-black text-white"
                  >
                    <span>🎖️</span>
                    <span>{badges.length} Badges</span>
                  </button>
                  <div className="bg-[#14082c]/90 border border-amber-400/40 rounded-full px-3 py-1 flex items-center gap-1.5 text-xs font-display font-black text-amber-300">
                    <span>✨</span>
                    <span>{xp} XP</span>
                  </div>
                  <div className="bg-[#14082c]/90 border border-emerald-400/40 rounded-full px-3 py-1 flex items-center gap-1.5 text-xs font-display font-black text-white">
                    <span>⭐</span>
                    <span>{totalStars} / 30</span>
                  </div>
                  <button
                    onClick={onComplete}
                    className="btn-gold text-xs font-black px-4 py-1.5 rounded-full cursor-pointer"
                  >
                    Reflect 📝 →
                  </button>
                </div>
              </div>

              {/* 5x2 World Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5 sm:gap-3 w-full flex-1 min-h-0 overflow-y-auto p-1">
                {WORLDS.map((world, idx) => {
                  const prog = worldProgress[world.id];
                  const stars = prog ? calcStars(prog.correct, prog.total) : 0;
                  return (
                    <motion.button
                      key={world.id}
                      whileHover={{ y: -3, scale: 1.02 }}
                      onClick={() => handleWorldSelect(world)}
                      style={{ borderColor: `${world.accent}88` }}
                      className="p-2.5 sm:p-3 rounded-2xl border-2 bg-[#14082c]/95 flex flex-col items-center justify-between text-center cursor-pointer shadow-lg transition-all min-h-[125px]"
                    >
                      <div className="w-full flex items-center justify-between text-[11px] font-bold text-slate-300">
                        <span className="bg-white/10 px-2 py-0.5 rounded-md font-mono">W{idx + 1}</span>
                        <span style={{ color: world.accent }} className="font-extrabold">
                          {prog ? `${stars}★` : 'OPEN'}
                        </span>
                      </div>

                      <span className="text-3xl sm:text-4xl my-1 drop-shadow-md">{world.emoji}</span>

                      <div className="w-full">
                        <span
                          style={{ color: world.accent }}
                          className="font-display font-extrabold text-xs sm:text-sm leading-tight block truncate"
                        >
                          {world.name}
                        </span>
                        <span className="text-[10px] text-slate-300 block line-clamp-2 mt-0.5 leading-tight">
                          {world.description}
                        </span>
                      </div>

                      <div className="mt-1">
                        {prog ? (
                          <StarRow stars={stars} />
                        ) : (
                          <span className="text-emerald-400 text-[11px] font-bold">Play →</span>
                        )}
                      </div>
                    </motion.button>
                  );
                })}
              </div>
            </motion.div>
          )}

          {screen === 'modes' && selectedWorld && (
            <motion.div
              key="modes"
              initial={{ opacity: 0, x: 18 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -18 }}
              className="w-full flex flex-col items-center flex-1 min-h-0 justify-between overflow-y-auto py-1"
            >
              <div className="w-full flex items-center justify-between shrink-0">
                <button
                  onClick={() => setScreen('worlds')}
                  className="btn-secondary text-xs py-1.5 px-4 rounded-full cursor-pointer"
                >
                  ← Back to Worlds
                </button>
                <span className="text-xs font-mono font-bold text-slate-300">
                  Boss: {selectedWorld.boss.emoji} {selectedWorld.boss.name}
                </span>
              </div>

              <div className="my-2 text-center shrink-0">
                <div className="text-4xl sm:text-5xl mb-1">{selectedWorld.emoji}</div>
                <h2
                  style={{ color: selectedWorld.accent }}
                  className="font-display font-black text-2xl sm:text-3xl"
                >
                  {selectedWorld.name}
                </h2>
                <p className="text-xs sm:text-sm text-slate-300 font-semibold mt-0.5">
                  {selectedWorld.description}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full max-w-2xl my-auto py-2">
                {PLAY_MODES.map((mode) => (
                  <motion.button
                    key={mode.id}
                    whileHover={{ y: -2, scale: 1.01 }}
                    onClick={() => handleModeSelect(mode)}
                    className="p-4 rounded-2xl border-2 border-purple-400/35 hover:border-amber-400 bg-[#14082c]/95 text-center flex flex-col items-center gap-1.5 cursor-pointer shadow-lg transition"
                  >
                    <span className="text-3xl">{mode.icon}</span>
                    <span className="font-display font-black text-base text-white">{mode.name}</span>
                    <span className="text-xs text-slate-300 font-semibold">{mode.desc}</span>
                  </motion.button>
                ))}
              </div>
            </motion.div>
          )}

          {screen === 'playing' && (
            <motion.div
              key="playing"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="w-full flex flex-col items-center flex-1 min-h-0 overflow-hidden"
            >
              {/* Breadcrumb */}
              <div className="w-full max-w-[620px] flex items-center justify-between mb-2 shrink-0">
                <button
                  onClick={() => setScreen('modes')}
                  className="bg-white/10 hover:bg-white/20 text-white text-xs font-bold px-3 py-1 rounded-full cursor-pointer transition"
                >
                  ← {selectedWorld?.emoji} {selectedWorld?.name}
                </button>
                <span
                  style={{ color: selectedWorld?.accent }}
                  className="font-display font-black text-xs sm:text-sm"
                >
                  {selectedMode?.icon} {selectedMode?.name}
                </span>
              </div>

              <div className="w-full flex-1 min-h-0 flex flex-col items-center overflow-hidden">
                {renderGame()}
              </div>
            </motion.div>
          )}

          {screen === 'worldComplete' && lastResult && selectedWorld && (
            <motion.div
              key="complete"
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              className="w-full flex-1 min-h-0 flex flex-col items-center justify-center"
            >
              <div className="bg-[#120728]/95 border-2 border-amber-400/50 rounded-3xl p-6 sm:p-8 max-w-md w-full text-center shadow-2xl">
                <div className="text-5xl mb-2">{selectedWorld.emoji}</div>
                <h2 className="font-display font-black text-2xl text-amber-300 mb-2">
                  {selectedWorld.name} Complete!
                </h2>
                <StarRow stars={calcStars(lastResult.correct, lastResult.total)} />
                <p className="my-3 text-base font-bold text-slate-100">
                  {lastResult.correct} / {lastResult.total} correct · {lastResult.xp} XP
                </p>
                {lastResult.boss && !lastResult.lost && (
                  <p className="text-amber-300 font-display font-extrabold text-sm mb-2">
                    👑 Boss Defeated! +{XP_REWARDS.BOSS_WIN} XP · {selectedWorld.boss.reward}
                  </p>
                )}
                <div className="flex gap-2.5 justify-center flex-wrap mt-4">
                  <Button variant="outline" size="sm" onClick={() => handleModeSelect(selectedMode)}>
                    🔄 Again
                  </Button>
                  <Button variant="outline" size="sm" onClick={() => setScreen('worlds')}>
                    🌍 Worlds
                  </Button>
                  <Button variant="primary" size="sm" onClick={onComplete}>
                    📓 Reflect
                  </Button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {showBadges && <BadgesModal unlockedBadges={badges} onClose={() => setShowBadges(false)} />}
    </div>
  );
}
