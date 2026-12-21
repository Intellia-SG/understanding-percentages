// src/features/reflect/ReflectPhase.jsx
import React, { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import ProgressRing from '../../components/ProgressRing.jsx';
import FloatingSymbols from '../../components/FloatingSymbols.jsx';
import Button from '../../components/Button.jsx';
import { getReflectQuestions } from '../../core/questions/questionFactory.js';
import { WORLDS } from '../../config/worlds.config.js';
import { calcStars } from '../../core/questions/questionBank.js';
import { sounds } from '../../utils/audio.js';
import { reflectIntroNarration, reflectResultsNarration } from '../../utils/narration.js';

const TAKEAWAYS = [
  { icon: '➗', text: 'To convert a fraction to a percent: Numerator ÷ Denominator × 100 (or scale the denominator to 100).' },
  { icon: '💯', text: 'A percent is just a fraction out of 100 — e.g. 75% = 75/100 = 3/4.' },
  { icon: '🔁', text: 'You can convert backwards too — put the percent over 100 and simplify to lowest terms.' },
  { icon: '📏', text: 'Benchmark percents like 25%, 50%, and 75% help compare real-world fractions fairly.' },
];

const CONFIDENCE_OPTIONS = [
  { emoji: '🌟', text: "I'm great at converting fractions and percentages!" },
  { emoji: '👍', text: 'I can convert most fractions and percentages!' },
  { emoji: '📚', text: "I'm still practicing and getting stronger!" },
];

function StarRating({ stars }) {
  return (
    <div className="star-rating" style={{ fontSize: '1.4rem', margin: '6px 0' }}>
      {[0, 1, 2].map((i) => (
        <span key={i} className={i < stars ? 'star-filled' : 'star-empty'}>
          ⭐
        </span>
      ))}
    </div>
  );
}

function ReflectQuestion({ question, onAnswer, answered }) {
  const [sel, setSel] = useState(null);
  const pick = (opt) => {
    if (answered) return;
    setSel(opt);
    sounds[opt === question.correctAnswer ? 'correct' : 'wrong']();
    setTimeout(() => onAnswer(opt === question.correctAnswer), 320);
  };

  const isPercentOptions =
    question.missingSlot === 'percent' ||
    question.type === 'benchmark_number_line' ||
    question.type === 'word_problem_percent' ||
    question.type === 'convert_then_check';

  return (
    <div>
      <p className="question-text text-base sm:text-lg mb-3 text-white">{question.questionText}</p>
      <div className="options-grid">
        {question.options.map((opt) => {
          let cls = 'option-btn';
          if (answered || sel !== null) {
            if (opt === question.correctAnswer) cls += ' correct';
            else if (opt === sel) cls += ' wrong';
            else cls += ' disabled';
          } else if (sel === opt) {
            cls += ' selected';
          }
          const label = isPercentOptions && typeof opt === 'number' ? `${opt}%` : opt;
          return (
            <button key={opt} className={cls} onClick={() => pick(opt)}>
              {label}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default function ReflectPhase({
  onHome,
  onRestart,
  playNarration,
  stop,
  audioEnabled,
  xp = 0,
  bestStreak = 0,
  badges = [],
  worldProgress = {},
  onReflectComplete,
}) {
  const [screen, setScreen] = useState('quiz'); // 'quiz' | 'confidence' | 'results'
  const [qIndex, setQIndex] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [confidence, setConfidence] = useState(null);
  const questions = useMemo(() => getReflectQuestions(5), []);
  const total = questions.length;

  const correctCount = answers.filter(Boolean).length;

  useEffect(() => {
    if (!audioEnabled) return;
    if (screen === 'quiz' && qIndex === 0 && answers.length === 0) {
      playNarration?.(reflectIntroNarration());
    } else if (screen === 'results') {
      playNarration?.(reflectResultsNarration(correctCount, total));
    }
    return () => stop?.();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [screen, audioEnabled]);

  const totalWorldStars = WORLDS.reduce((acc, w) => {
    const p = worldProgress[w.id];
    return acc + (p ? calcStars(p.correct, p.total) : 0);
  }, 0);

  const handleAnswer = (ok) => {
    const updated = [...answers, ok];
    setAnswers(updated);
    if (qIndex + 1 >= total) {
      setTimeout(() => setScreen('confidence'), 380);
      return;
    }
    setTimeout(() => setQIndex((i) => i + 1), 500);
  };

  const handleConfidence = (i) => {
    setConfidence(i);
    sounds.badge();
    onReflectComplete?.();
    setTimeout(() => setScreen('results'), 420);
  };

  const pct = total > 0 ? Math.round((correctCount / total) * 100) : 0;
  const stars = pct >= 90 ? 3 : pct >= 70 ? 2 : pct >= 50 ? 1 : 0;

  return (
    <div className="flex-1 min-h-0 flex flex-col items-center justify-center p-2 sm:p-4 relative overflow-hidden select-none z-10 w-full h-full">
      <FloatingSymbols />

      <div className="w-full max-w-4xl max-h-[calc(100dvh-var(--header-h,64px)-16px)] bg-[#160b38]/95 border-2 border-purple-400/40 rounded-3xl p-4 sm:p-6 shadow-2xl backdrop-blur-md flex flex-col items-center fade-in-up z-20 my-auto overflow-y-auto overflow-x-hidden">
        <div className="phase-band phase-band--reflect mb-2 shrink-0" />

        {screen === 'quiz' && questions[qIndex] && (
          <div className="w-full max-w-xl flex flex-col gap-3 my-auto">
            <div className="flex items-center justify-between">
              <h2 className="font-display font-black text-xl sm:text-2xl text-white">📓 Reflect Check-Up</h2>
              <span className="text-amber-300 font-display font-black text-sm">
                Question {qIndex + 1} / {total}
              </span>
            </div>

            <div className="progress-bar-track">
              <div className="progress-bar-fill" style={{ width: `${(qIndex / total) * 100}%` }} />
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={qIndex}
                className="bg-[#1e1044]/95 border-2 border-purple-400/40 rounded-2xl p-4 sm:p-5"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.2 }}
              >
                <ReflectQuestion
                  question={questions[qIndex]}
                  onAnswer={handleAnswer}
                  answered={answers.length > qIndex}
                />
              </motion.div>
            </AnimatePresence>
          </div>
        )}

        {screen === 'confidence' && (
          <div className="w-full max-w-lg text-center flex flex-col gap-3 my-auto">
            <h2 className="font-display font-black text-xl sm:text-2xl text-amber-300">💭 How do you feel?</h2>
            <p className="font-bold text-slate-200 text-sm sm:text-base">
              How confident do you feel converting between fractions and percentages?
            </p>
            <div className="flex flex-col gap-2.5">
              {CONFIDENCE_OPTIONS.map((opt, i) => (
                <button
                  key={i}
                  className={`option-btn${confidence === i ? ' selected' : ''}`}
                  onClick={() => handleConfidence(i)}
                  style={{ display: 'flex', alignItems: 'center', gap: 12, justifyContent: 'flex-start', textAlign: 'left' }}
                >
                  <span style={{ fontSize: '1.5rem' }}>{opt.emoji}</span>
                  <span>{opt.text}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {screen === 'results' && (
          <div className="w-full flex flex-col items-center gap-3">
            <h2 className="font-display font-black text-2xl sm:text-3xl text-white">
              🏆 Learning Debrief &amp; Scorecard
            </h2>

            {/* Top Scorecard Row */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 w-full">
              <div className="bg-[#1a0e42]/95 border border-purple-400/35 rounded-2xl p-2.5 flex flex-col items-center">
                <ProgressRing value={pct} displayValue={`${correctCount}/${total}`} label="Reflect" size={76} strokeWidth={7} />
                <StarRating stars={stars} />
              </div>

              <div className="bg-[#1a0e42]/95 border border-purple-400/35 rounded-2xl p-3 flex flex-col items-center justify-center text-center">
                <span className="text-xl">✨</span>
                <span className="font-display font-black text-2xl text-amber-400">{xp}</span>
                <span className="text-xs font-black text-slate-300">Total XP</span>
              </div>

              <div className="bg-[#1a0e42]/95 border border-purple-400/35 rounded-2xl p-3 flex flex-col items-center justify-center text-center">
                <span className="text-xl">⭐</span>
                <span className="font-display font-black text-2xl text-amber-400">{totalWorldStars} / 30</span>
                <span className="text-xs font-black text-slate-300">World Stars</span>
              </div>

              <div className="bg-[#1a0e42]/95 border border-purple-400/35 rounded-2xl p-3 flex flex-col items-center justify-center text-center">
                <span className="text-xl">🔥</span>
                <span className="font-display font-black text-2xl text-amber-400">{bestStreak}</span>
                <span className="text-xs font-black text-slate-300">Best Streak · {badges.length} 🎖️</span>
              </div>
            </div>

            {/* Key Takeaways */}
            <div className="w-full bg-[#1a0e42]/90 border border-purple-400/30 rounded-2xl p-3.5 text-left">
              <h3 className="font-display font-black text-sm sm:text-base text-amber-300 mb-2">
                📌 Key Grade 5 Takeaways
              </h3>
              <ul className="flex flex-col gap-1.5 text-xs sm:text-sm text-slate-100 font-semibold">
                {TAKEAWAYS.map((t, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="shrink-0">{t.icon}</span>
                    <span>{t.text}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Golden Formula Pill */}
            <div className="conversion-fact-box w-full">
              <span className="mass-value">Numerator ÷ Denominator × 100 = Percent</span>
            </div>

            {/* Actions */}
            <div className="flex gap-3 justify-center pt-1">
              <Button variant="outline" size="sm" onClick={onRestart}>
                🔄 Play Again
              </Button>
              <Button variant="primary" size="sm" onClick={onHome}>
                🏠 Home
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
