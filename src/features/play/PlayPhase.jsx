// src/features/play/PlayPhase.jsx
import React, { useState, useEffect, useRef, useCallback } from 'react';
import { FloatingSymbols } from '../../components/FloatingSymbols.jsx';
import { KingdomMap } from '../../components/gamification/KingdomMap.jsx';
import { BadgesModal } from '../../components/gamification/BadgesModal.jsx';
import { BossBattleModal } from './BossBattleModal.jsx';
import QuestionCard from './QuestionCard.jsx';
import FeedbackOverlay from '../../components/FeedbackOverlay.jsx';
import { WORLDS } from '../../config/worlds.config.js';
import { generateModeQuestions } from '../../core/questions/questionFactory.js';
import { calcStarsNormalised, calcXP } from '../../utils/scoring.js';
import { checkBadges } from '../../utils/badgeEngine.js';
import { narrate, stopNarration, playClickSound, playCorrectChime, playWrongSound } from '../../utils/audio.js';
import { bossBattleNarration, bossWinNarration, CORRECT_NARRATIONS, WRONG_NARRATIONS } from '../../utils/narration.js';

const MODE_LIST = [
  { id: 'guided', name: 'Guided Practice', icon: '🧭', questions: 5, hints: true, timed: false, lives: null },
  { id: 'independent', name: 'Independent Practice', icon: '📝', questions: 10, hints: false, timed: false, lives: null },
  { id: 'timed', name: 'Timed Challenge', icon: '⏱️', questions: 8, hints: false, timed: true, lives: null },
  { id: 'boss', name: 'Boss Battle', icon: '👑', questions: 5, hints: false, timed: false, lives: 3 },
];

export default function PlayPhase({
  muted = false,
  xp = 0,
  streak = 0,
  bestStreak = 0,
  totalCorrect = 0,
  totalAnswered = 0,
  bossesDefeated = 0,
  simCompleted = [false, false, false],
  badges = [],
  worldResults = Array(10).fill(null),
  onUpdateScore,
  onGoReflect,
}) {
  const [selectedMode, setSelectedMode] = useState('independent');
  const [activeWorld, setActiveWorld] = useState(null);
  const [pendingBossWorld, setPendingBossWorld] = useState(null);
  const [questions, setQuestions] = useState([]);
  const [qIdx, setQIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [feedback, setFeedback] = useState(null);
  const [hintLevel, setHintLevel] = useState(0);
  const [lives, setLives] = useState(3);
  const [timeLeft, setTimeLeft] = useState(60);
  const [correctInSession, setCorrectInSession] = useState(0);
  const [showBadgesModal, setShowBadgesModal] = useState(false);

  const timerRef = useRef(null);

  const totalStars = worldResults.reduce((a, b) => a + (b || 0), 0);
  const completedWorldsCount = worldResults.filter((r) => r != null && r > 0).length;

  const currentQ = questions[qIdx];

  const handleTimeout = useCallback(() => {
    const q = questions[qIdx];
    if (!q || feedback !== null) return;
    playWrongSound();
    onUpdateScore({ xpDelta: 0, isCorrect: false, newBadges: [] });
    setFeedback({
      status: 'wrong',
      title: 'Time’s Up! ⏱️',
      explanation: `60 seconds expired. ${q.explanation}`,
      xpGained: 0,
      badge: null,
    });
  }, [questions, qIdx, feedback, onUpdateScore]);

  useEffect(() => {
    if (activeWorld !== null && selectedMode === 'timed' && !feedback) {
      setTimeLeft(60);
      timerRef.current = setInterval(() => {
        setTimeLeft((t) => {
          if (t <= 1) {
            clearInterval(timerRef.current);
            return 0;
          }
          return t - 1;
        });
      }, 1000);
    }
    return () => clearInterval(timerRef.current);
  }, [activeWorld, selectedMode, qIdx, feedback]);

  useEffect(() => {
    if (activeWorld !== null && selectedMode === 'timed' && timeLeft === 0 && !feedback) {
      handleTimeout();
    }
  }, [activeWorld, selectedMode, timeLeft, feedback, handleTimeout]);

  const launchWorldSession = (worldIdx, modeId) => {
    const modeConfig = MODE_LIST.find((m) => m.id === modeId) || MODE_LIST[1];
    const sessionQuestions = generateModeQuestions(worldIdx, modeConfig.questions, {
      excludeHard: modeId === 'guided',
    });

    setQuestions(sessionQuestions);
    setQIdx(0);
    setSelectedOption(null);
    setFeedback(null);
    setHintLevel(0);
    setCorrectInSession(0);
    setTimeLeft(60);
    setLives(modeConfig.lives || 3);
    setActiveWorld(worldIdx);
  };

  const handleSelectWorld = (worldIdx) => {
    playClickSound();
    if (selectedMode === 'boss') {
      setPendingBossWorld(worldIdx);
    } else {
      launchWorldSession(worldIdx, selectedMode);
    }
  };

  const handleOptionSelect = (opt) => {
    if (selectedOption !== null || feedback !== null || !currentQ) return;
    clearInterval(timerRef.current);
    setSelectedOption(opt);

    const isCorrect = opt === currentQ.correctAnswer;

    if (isCorrect) {
      playCorrectChime();
      const nextCorrect = correctInSession + 1;
      setCorrectInSession(nextCorrect);
      const earnedXP = calcXP({ attempts: 1, hintsUsed: hintLevel, streak: streak + 1 });

      if (!muted) {
        narrate(CORRECT_NARRATIONS[nextCorrect % CORRECT_NARRATIONS.length], true);
      }

      const nextBadges = checkBadges({
        totalCorrect: totalCorrect + 1,
        totalAnswered: totalAnswered + 1,
        streak: streak + 1,
        bestStreak: Math.max(bestStreak, streak + 1),
        simCompleted,
        worldResults,
        bossesDefeated,
        journeyComplete: false,
        badges,
      });

      onUpdateScore({
        xpDelta: earnedXP,
        isCorrect: true,
        newBadges: nextBadges.map((b) => b.id),
      });

      setFeedback({
        status: 'correct',
        title: 'Spot On! 🎯',
        explanation: currentQ.explanation,
        xpGained: earnedXP,
        badge: nextBadges.length > 0 ? nextBadges[0] : null,
      });
    } else {
      playWrongSound();
      let nextLives = lives;
      if (selectedMode === 'boss') {
        nextLives = Math.max(0, lives - 1);
        setLives(nextLives);
      }

      if (!muted) {
        narrate(WRONG_NARRATIONS[qIdx % WRONG_NARRATIONS.length], true);
      }

      onUpdateScore({
        xpDelta: 0,
        isCorrect: false,
        newBadges: [],
      });

      setFeedback({
        status: 'wrong',
        title: selectedMode === 'boss' && nextLives <= 0 ? 'Out of Lives! 💔' : 'Not Quite! 🔍',
        explanation: currentQ.explanation,
        xpGained: 0,
        badge: null,
        outOfLives: selectedMode === 'boss' && nextLives <= 0,
      });
    }
  };

  const finishQuizSession = (finalCorrect) => {
    clearInterval(timerRef.current);
    const totalQ = questions.length;
    const starsEarned = calcStarsNormalised(finalCorrect, totalQ);
    const bossWon = selectedMode === 'boss' && lives > 0 && starsEarned >= 1;

    if (!muted && bossWon) {
      narrate(bossWinNarration(), true);
    }

    onUpdateScore({
      worldIdx: activeWorld,
      stars: starsEarned,
      bossWon,
      xpDelta: bossWon ? 50 : 0,
    });

    setActiveWorld(null);
    setFeedback(null);
  };

  const handleNextQuestion = () => {
    const outOfLives = feedback?.outOfLives;
    setFeedback(null);
    setSelectedOption(null);
    setHintLevel(0);

    if (outOfLives) {
      finishQuizSession(correctInSession);
      return;
    }

    if (qIdx < questions.length - 1) {
      setQIdx((i) => i + 1);
    } else {
      finishQuizSession(correctInSession);
    }
  };

  const handleUseHint = () => {
    playClickSound();
    if (hintLevel < 2) {
      setHintLevel((h) => h + 1);
    }
  };

  return (
    <div className="flex-1 min-h-0 flex flex-col items-center justify-center p-2 sm:p-4 relative overflow-hidden select-none z-10 w-full">
      <FloatingSymbols />

      <div className="w-full max-w-6xl max-h-[calc(100dvh-var(--header-h,56px)-16px)] glass-card flex flex-col items-center text-center fade-in-up z-20 my-auto py-3.5 sm:py-5 px-4 sm:px-7 overflow-hidden bg-[#160b38]/95 border-2 border-purple-400/40 rounded-3xl shadow-2xl backdrop-blur-md">
        <div className="phase-band phase-band--play w-24 h-1.5 bg-emerald-400 rounded-full mb-2 shadow-[0_0_16px_rgba(52,211,153,0.85)] shrink-0" />

        {/* VIEW 1: WORLD SELECTION & MODES */}
        {activeWorld === null && (
          <div className="w-full flex flex-col items-center flex-1 min-h-0 overflow-hidden">
            <div className="w-full flex flex-wrap items-center justify-between gap-2 mb-2.5 shrink-0">
              <div className="flex items-center gap-2.5">
                <span className="text-2xl sm:text-3xl">🎮</span>
                <div className="text-left">
                  <h2 className="font-display font-black text-emerald-200 text-lg sm:text-2xl leading-tight">
                    Practice Percent Worlds
                  </h2>
                  <span className="text-xs sm:text-sm font-extrabold text-emerald-300">
                    10 Worlds · {completedWorldsCount}/10 Played · Pick a mode &amp; world!
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2 flex-wrap">
                <button
                  onClick={() => {
                    playClickSound();
                    setShowBadgesModal(true);
                  }}
                  className="bg-[#14082c]/90 border border-purple-400/40 rounded-full px-3 py-1.5 flex items-center gap-1.5 shadow-md cursor-pointer hover:border-amber-400 transition"
                >
                  <span className="text-sm">🎖️</span>
                  <span className="font-display font-black text-white text-xs sm:text-sm">
                    {badges.length} Badges
                  </span>
                </button>

                <div className="bg-[#14082c]/90 border border-emerald-400/40 rounded-full px-3 py-1.5 flex items-center gap-1.5 shadow-md">
                  <span className="text-amber-400 text-sm">⭐</span>
                  <span className="font-display font-black text-white text-xs sm:text-sm">
                    {totalStars} / 30
                  </span>
                </div>

                <div className="bg-[#14082c]/90 border border-amber-400/40 rounded-full px-3 py-1.5 flex items-center gap-1.5 shadow-md">
                  <span className="text-sm">✨</span>
                  <span className="font-display font-black text-amber-300 text-xs sm:text-sm">
                    {xp} XP
                  </span>
                </div>

                <button
                  onClick={() => {
                    playClickSound();
                    onGoReflect();
                  }}
                  className="btn-gold text-xs sm:text-sm font-black px-4 py-1.5 shadow-lg cursor-pointer"
                >
                  Go to Reflect 📝
                </button>
              </div>
            </div>

            {/* 4 Mode Selector Tabs */}
            <div className="w-full max-w-2xl bg-[#120726]/80 border border-white/10 rounded-2xl p-1.5 mb-2.5 grid grid-cols-2 sm:grid-cols-4 gap-1.5 shrink-0">
              {MODE_LIST.map((m) => {
                const isActive = selectedMode === m.id;
                return (
                  <button
                    key={m.id}
                    onClick={() => {
                      playClickSound();
                      setSelectedMode(m.id);
                    }}
                    className={`py-1.5 px-2 rounded-xl font-display font-bold text-xs sm:text-sm flex items-center justify-center gap-1.5 transition cursor-pointer ${
                      isActive
                        ? 'bg-emerald-500 text-slate-950 shadow-md font-black scale-[1.02]'
                        : 'text-slate-300 hover:text-white hover:bg-white/5'
                    }`}
                  >
                    <span>{m.icon}</span>
                    <span className="truncate">{m.name}</span>
                  </button>
                );
              })}
            </div>

            {/* 10 Worlds Grid */}
            <div className="w-full flex-1 min-h-0 overflow-y-auto">
              <KingdomMap worldResults={worldResults} onSelectWorld={handleSelectWorld} />
            </div>
          </div>
        )}

        {/* VIEW 2: ACTIVE QUESTION SESSION */}
        {activeWorld !== null && currentQ && (
          <div className="w-full flex flex-col items-center flex-1 min-h-0 overflow-y-auto overflow-x-hidden justify-between gap-2">
            {/* Top Quiz Stats Bar */}
            <div className="w-full max-w-4xl flex flex-wrap items-center justify-between border-b border-white/10 pb-2 shrink-0 gap-2">
              <div className="flex items-center gap-2">
                <button
                  onClick={() => {
                    clearInterval(timerRef.current);
                    stopNarration();
                    setActiveWorld(null);
                  }}
                  className="bg-white/10 hover:bg-white/20 text-white text-xs font-bold px-3 py-1 rounded-full transition cursor-pointer"
                >
                  ← Map
                </button>
                <div className="flex items-baseline gap-1.5 text-left">
                  <span className="font-display font-black text-sm sm:text-base text-white">
                    {WORLDS[activeWorld].emoji} {WORLDS[activeWorld].name}
                  </span>
                  <span className="text-[11px] font-bold text-slate-400 hidden sm:inline">
                    ({MODE_LIST.find((m) => m.id === selectedMode)?.name})
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2">
                {selectedMode === 'boss' && (
                  <div className="flex items-center gap-1 bg-rose-950/70 border border-rose-400/40 px-2.5 py-0.5 rounded-full text-rose-300 text-xs font-bold">
                    <span>❤️</span>
                    <span>{lives}</span>
                  </div>
                )}

                {selectedMode === 'timed' && (
                  <div
                    className={`flex items-center gap-1 px-2.5 py-0.5 rounded-full border text-xs font-black ${
                      timeLeft <= 10
                        ? 'bg-rose-950/80 border-rose-400 text-rose-300 animate-pulse'
                        : 'bg-white/10 border-white/20 text-amber-300'
                    }`}
                  >
                    <span>⏱️</span>
                    <span>{timeLeft}s</span>
                  </div>
                )}

                <div className="flex items-center gap-1 bg-[#14082c]/90 border border-amber-400/40 px-2.5 py-0.5 rounded-full text-xs font-black text-amber-300">
                  <span>🔥</span>
                  <span>{streak}</span>
                </div>

                <div className="bg-white/10 border border-white/15 px-2.5 py-0.5 rounded-full text-xs font-black text-slate-200">
                  Q {qIdx + 1} / {questions.length}
                </div>

                <div className="hidden sm:flex items-center gap-1 bg-[#14082c]/90 border border-purple-400/40 px-2.5 py-0.5 rounded-full text-xs font-black text-purple-200">
                  <span>✨</span>
                  <span>{xp} XP</span>
                </div>
              </div>
            </div>

            <QuestionCard
              question={currentQ}
              selectedOption={selectedOption}
              onSelectOption={handleOptionSelect}
              showHints={selectedMode === 'guided'}
              hintLevel={hintLevel}
              onUseHint={handleUseHint}
              disabled={selectedOption !== null}
            />

            {feedback && (
              <FeedbackOverlay
                status={feedback.status}
                title={feedback.title}
                explanation={feedback.explanation}
                xpGained={feedback.xpGained}
                badge={feedback.badge}
                onNext={handleNextQuestion}
                nextLabel={
                  feedback.outOfLives
                    ? 'Finish Battle →'
                    : qIdx < questions.length - 1
                    ? 'Next Question →'
                    : 'Finish World ✓'
                }
              />
            )}
          </div>
        )}

        {/* Boss Battle Modal */}
        {pendingBossWorld !== null && (
          <BossBattleModal
            boss={WORLDS[pendingBossWorld].boss}
            lives={3}
            onClose={() => setPendingBossWorld(null)}
            onStart={() => {
              const target = pendingBossWorld;
              setPendingBossWorld(null);
              if (!muted) {
                narrate(bossBattleNarration(), true);
              }
              launchWorldSession(target, 'boss');
            }}
          />
        )}

        {/* Badges Modal */}
        {showBadgesModal && (
          <BadgesModal unlockedBadges={badges} onClose={() => setShowBadgesModal(false)} />
        )}
      </div>
    </div>
  );
}
