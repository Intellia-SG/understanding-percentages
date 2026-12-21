// src/App.jsx
import React, { useState, useCallback, useEffect } from 'react';

import IntroScreen from './components/IntroScreen.jsx';
import TopNav from './components/TopNav.jsx';

import WonderPhase from './features/wonder/WonderPhase.jsx';
import StoryPhase from './features/story/StoryPhase.jsx';
import SimulatePhase from './features/simulate/SimulatePhase.jsx';
import PlayPhase from './features/play/PlayPhase.jsx';
import ReflectPhase from './features/reflect/ReflectPhase.jsx';

import { useAudio } from './core/audio/useAudio.js';
import { resetSession } from './core/questions/questionFactory.js';
import { checkBadges, calcStars } from './core/questions/questionBank.js';
import { WORLDS, XP_REWARDS } from './config/worlds.config.js';

const PHASE_ORDER = ['intro', 'wonder', 'story', 'simulate', 'play', 'reflect'];

export default function App() {
  const [phase, setPhase] = useState('intro');
  const [slideInfo, setSlideInfo] = useState(null);
  const [simCompleted, setSimCompleted] = useState([false, false, false]);
  const [worldProgress, setWorldProgress] = useState({});
  const [xp, setXp] = useState(0);
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);
  const [totalScore, setTotalScore] = useState(0);
  const [totalQuestions, setTotalQuestions] = useState(0);
  const [bossWon, setBossWon] = useState(false);
  const [reflectDone, setReflectDone] = useState(false);
  const [badges, setBadges] = useState([]);

  const { audioEnabled, toggleAudio, playNarration, stop } = useAudio();

  const go = useCallback(
    (targetPhase) => {
      stop();
      if (targetPhase !== 'story') setSlideInfo(null);
      setPhase(targetPhase);
    },
    [stop]
  );

  const advance = useCallback(() => {
    stop();
    const idx = PHASE_ORDER.indexOf(phase);
    if (idx < PHASE_ORDER.length - 1) {
      const next = PHASE_ORDER[idx + 1];
      if (next !== 'story') setSlideInfo(null);
      setPhase(next);
    }
  }, [phase, stop]);

  const resetAll = useCallback(() => {
    stop();
    resetSession();
    setSlideInfo(null);
    setSimCompleted([false, false, false]);
    setWorldProgress({});
    setXp(0);
    setStreak(0);
    setBestStreak(0);
    setTotalScore(0);
    setTotalQuestions(0);
    setBossWon(false);
    setReflectDone(false);
    setBadges([]);
    setPhase('intro');
  }, [stop]);

  const restartPlay = useCallback(() => {
    stop();
    resetSession();
    setSlideInfo(null);
    setPhase('wonder');
  }, [stop]);

  const handleCompleteStation = useCallback((idx) => {
    setSimCompleted((prev) => {
      if (prev[idx]) return prev;
      const next = [...prev];
      next[idx] = true;
      setXp((x) => x + XP_REWARDS.STATION_COMPLETE);
      return next;
    });
  }, []);

  const handleAnswerEvent = useCallback(({ isCorrect, xpDelta = 0, bossWon: wonBoss = false }) => {
    if (xpDelta) setXp((x) => x + xpDelta);
    if (wonBoss) setBossWon(true);
    if (isCorrect !== undefined) {
      setTotalQuestions((q) => q + 1);
      if (isCorrect) {
        setTotalScore((s) => s + 1);
        setStreak((st) => {
          const next = st + 1;
          setBestStreak((b) => Math.max(b, next));
          return next;
        });
      } else {
        setStreak(0);
      }
    }
  }, []);

  const handleWorldFinish = useCallback((worldId, result) => {
    setWorldProgress((prev) => {
      const existing = prev[worldId];
      const newStars = calcStars(result.correct, result.total);
      const oldStars = existing ? calcStars(existing.correct, existing.total) : -1;
      if (!existing || newStars >= oldStars) {
        return { ...prev, [worldId]: result };
      }
      return prev;
    });
    if (result.boss && !result.lost) {
      setBossWon(true);
    }
  }, []);

  useEffect(() => {
    const worldResults = WORLDS.map((w) => worldProgress[w.id] || null);
    const unlocked = checkBadges({
      totalScore,
      totalQuestions,
      maxStreak: bestStreak,
      simulateDone: simCompleted.every(Boolean),
      worldResults,
      bossWon,
      reflectDone,
    });
    if (unlocked.length > 0) {
      setBadges((prev) => Array.from(new Set([...prev, ...unlocked.map((b) => b.id)])));
    }
  }, [totalScore, totalQuestions, bestStreak, simCompleted, worldProgress, bossWon, reflectDone]);

  const hasProgress = xp > 0 || simCompleted.some(Boolean) || Object.keys(worldProgress).length > 0;
  const audioProps = { playNarration, stop, audioEnabled };

  return (
    <div className="app-container h-full w-full flex flex-col relative overflow-hidden">
      {phase !== 'intro' && (
        <TopNav
          phase={phase}
          muted={!audioEnabled}
          onToggleMute={toggleAudio}
          onHome={resetAll}
          onGoPhase={go}
          slideInfo={phase === 'story' ? slideInfo : null}
          hasProgress={hasProgress}
        />
      )}

      <main className={`app-main flex-1 flex flex-col min-h-0 w-full overflow-hidden relative ${phase === 'intro' ? '!pt-0' : ''}`}>
        {phase === 'intro' && <IntroScreen onBegin={() => go('wonder')} {...audioProps} />}
        {phase === 'wonder' && <WonderPhase onComplete={advance} {...audioProps} />}
        {phase === 'story' && (
          <StoryPhase
            onComplete={advance}
            onSlideChange={setSlideInfo}
            {...audioProps}
          />
        )}
        {phase === 'simulate' && (
          <SimulatePhase
            onComplete={advance}
            simCompleted={simCompleted}
            onCompleteStation={handleCompleteStation}
            {...audioProps}
          />
        )}
        {phase === 'play' && (
          <PlayPhase
            onComplete={advance}
            xp={xp}
            badges={badges}
            worldProgress={worldProgress}
            onWorldFinish={handleWorldFinish}
            onAnswerEvent={handleAnswerEvent}
            {...audioProps}
          />
        )}
        {phase === 'reflect' && (
          <ReflectPhase
            onHome={resetAll}
            onRestart={restartPlay}
            xp={xp}
            bestStreak={bestStreak}
            badges={badges}
            worldProgress={worldProgress}
            onReflectComplete={() => setReflectDone(true)}
            {...audioProps}
          />
        )}
      </main>
    </div>
  );
}
