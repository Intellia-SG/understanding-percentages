// src/features/play/BossBattle.jsx
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import QuestionCard from './QuestionCard.jsx';
import FeedbackOverlay from '../../components/FeedbackOverlay.jsx';
import Button from '../../components/Button.jsx';
import { XPPopup } from '../../components/CoinCounter.jsx';
import { XP_REWARDS } from '../../config/worlds.config.js';
import { sounds } from '../../utils/audio.js';
import { bossBattleNarration, bossWinNarration, CORRECT_NARRATIONS, WRONG_NARRATIONS } from '../../utils/narration.js';

export default function BossBattle({ questions, world, worldAccent, onComplete, playNarration, audioEnabled, onAnswerEvent }) {
  const [started, setStarted] = useState(false);
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState(null);
  const [confirmed, setConfirmed] = useState(false);
  const [lives, setLives] = useState(3);
  const [xp, setXp] = useState(0);
  const [correct, setCorrect] = useState(0);
  const [showFeedback, setShowFeedback] = useState(false);
  const [won, setWon] = useState(false);
  const [lost, setLost] = useState(false);
  const [popups, setPopups] = useState([]);

  const boss = world?.boss ?? { name: 'Number Boss', emoji: '👑', reward: 'Boss Badge 👑' };
  const question = questions[index];
  const isLast = index >= questions.length - 1;

  const handleConfirm = () => {
    if (selected === null || selected === undefined || confirmed) return;
    const isCorrect = selected === question.correctAnswer;
    setConfirmed(true);
    setShowFeedback(true);

    if (isCorrect) {
      sounds.correct();
      if (audioEnabled) playNarration?.([CORRECT_NARRATIONS[index % CORRECT_NARRATIONS.length]]);
      const gained = XP_REWARDS.CORRECT;
      setXp((x) => x + gained);
      setCorrect((c) => c + 1);
      onAnswerEvent?.({ isCorrect: true, xpDelta: gained });
      setPopups((p) => [...p, { id: Date.now(), amount: gained, x: '50%', y: '40%' }]);
      setTimeout(() => setPopups((p) => p.slice(1)), 1300);
    } else {
      sounds.wrong();
      if (audioEnabled) playNarration?.([WRONG_NARRATIONS[index % WRONG_NARRATIONS.length]]);
      setLives((l) => Math.max(0, l - 1));
      onAnswerEvent?.({ isCorrect: false, xpDelta: 0 });
    }
  };

  const handleDismiss = () => {
    setShowFeedback(false);
    // Note: lives & correct were ALREADY updated in handleConfirm
    if (lives <= 0) {
      setLost(true);
      return;
    }
    if (isLast) {
      sounds.badge();
      setWon(true);
      playNarration?.(bossWinNarration());
      onAnswerEvent?.({ bossWon: true, xpDelta: XP_REWARDS.BOSS_WIN });
      onComplete?.({
        xp: xp + XP_REWARDS.BOSS_WIN,
        correct,
        total: questions.length,
        boss: true,
        lost: false,
      });
      return;
    }
    setIndex((i) => i + 1);
    setSelected(null);
    setConfirmed(false);
  };

  if (!started) {
    return (
      <div className="boss-banner glass-card my-auto">
        <motion.div
          className="boss-emoji"
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ repeat: Infinity, duration: 1.6 }}
        >
          {boss.emoji}
        </motion.div>
        <h2 className="boss-title">{boss.name}</h2>
        <p className="boss-subtitle">
          Answer {questions.length} questions to defeat the boss! You have 3 lives ❤️❤️❤️
        </p>
        <div className="conversion-fact-box" style={{ marginBottom: 18 }}>
          🔑 Remember: <span className="mass-value">Numerator ÷ Denominator × 100 = Percent</span>
        </div>
        <Button
          variant="primary"
          size="lg"
          onClick={() => {
            playNarration?.(bossBattleNarration());
            setStarted(true);
          }}
        >
          Begin Boss Battle! 👑
        </Button>
      </div>
    );
  }

  if (won) {
    return (
      <motion.div className="boss-result-screen glass-card my-auto" initial={{ scale: 0.85, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}>
        <div className="boss-result-emoji">🏆</div>
        <h2 className="boss-title">Boss Defeated!</h2>
        <p style={{ color: 'rgba(255,255,255,0.85)', marginBottom: 6 }}>You earned: {boss.reward}</p>
        <p style={{ color: 'var(--gold)', fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '1.1rem' }}>
          +{XP_REWARDS.BOSS_WIN} XP Bonus! 🎉
        </p>
      </motion.div>
    );
  }

  if (lost) {
    return (
      <div className="boss-result-screen glass-card my-auto">
        <div className="boss-result-emoji">💔</div>
        <h3 style={{ fontFamily: 'var(--font-display)', color: 'var(--red)', fontSize: '1.5rem', fontWeight: 800, marginBottom: 6 }}>
          Out of lives! Try again!
        </h3>
        <p style={{ color: 'var(--color-text-muted)', marginBottom: 16 }}>
          You answered {correct} / {questions.length} correctly.
        </p>
        <Button
          variant="primary"
          onClick={() => onComplete?.({ xp, correct, total: questions.length, boss: true, lost: true })}
        >
          Back to Results
        </Button>
      </div>
    );
  }

  if (!question) return null;

  return (
    <div style={{ position: 'relative', width: '100%', maxWidth: 620, display: 'flex', flexDirection: 'column', gap: 10, flex: 1, minHeight: 0 }}>
      <div className="hud" style={{ flexShrink: 0 }}>
        <div className="hud-item">
          {'❤️'.repeat(lives)}{'🖤'.repeat(3 - lives)}
        </div>
        <div className="hud-item">⭐ {xp} XP</div>
        <div className="hud-item">📝 {index + 1} / {questions.length}</div>
      </div>

      <div style={{ flexShrink: 0 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
          <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '0.9rem' }}>
            {boss.emoji} {boss.name}
          </span>
        </div>
        <div className="progress-bar-track">
          <div
            className="progress-bar-fill"
            style={{
              width: `${((questions.length - correct) / questions.length) * 100}%`,
              background: 'linear-gradient(90deg, var(--red), #fb7185)',
            }}
          />
        </div>
      </div>

      <div style={{ flex: 1, minHeight: 0, overflowY: 'auto', paddingBottom: 8 }}>
        <AnimatePresence mode="wait">
          <motion.div
            key={index}
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -24 }}
            transition={{ duration: 0.22 }}
          >
            <QuestionCard
              question={question}
              selected={selected}
              confirmed={confirmed}
              onSelect={setSelected}
              showHint={false}
              worldAccent={worldAccent}
            />
          </motion.div>
        </AnimatePresence>

        {!confirmed && (
          <div style={{ textAlign: 'center', marginTop: 12 }}>
            <Button variant="primary" onClick={handleConfirm} disabled={selected === null || selected === undefined}>
              Answer! ⚔️
            </Button>
          </div>
        )}
      </div>

      <FeedbackOverlay
        visible={showFeedback}
        correct={selected === question?.correctAnswer}
        message={
          selected === question?.correctAnswer
            ? "That's exactly right! Well done! 🎉"
            : 'Not quite! Remember: Numerator ÷ Denominator × 100 = Percent'
        }
        explanation={confirmed ? question?.explanation : null}
        onDismiss={handleDismiss}
        dismissLabel={lives <= 0 ? 'Continue →' : isLast ? 'Finish Battle →' : 'Next Question →'}
        autoAdvanceMs={selected === question?.correctAnswer ? 1600 : undefined}
      />

      <XPPopup popups={popups} />
    </div>
  );
}
