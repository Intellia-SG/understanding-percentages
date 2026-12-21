// src/features/play/QuestionCard.jsx
import React from 'react';
import HintBubble from '../../components/HintBubble.jsx';
import FractionPercentBond from '../../components/FractionPercentBond.jsx';
import PercentNumberLine from '../../components/PercentNumberLine.jsx';

function NumberLineOption({ pairStr, onClick, cls }) {
  const [lo, hi] = pairStr.split('-').map(Number);
  return (
    <button className={`number-line-btn${cls ? ' ' + cls : ''}`} onClick={onClick}>
      <PercentNumberLine lower={lo} upper={hi} value={lo} showValue={false} compact />
      <span className="number-line-label">{lo}%–{hi}%</span>
    </button>
  );
}

export default function QuestionCard({
  question,
  selected,
  confirmed,
  onSelect,
  showHint,
  worldAccent,
}) {
  const {
    type,
    questionText,
    visual,
    options,
    correctAnswer,
    explanation,
    numerator,
    denominator,
    percent,
    missingSlot,
    lineValue,
    lineLower,
    lineUpper,
  } = question;

  const topicLabel = type.replace(/_/g, ' ');
  const isPercentOptions =
    missingSlot === 'percent' ||
    type === 'benchmark_number_line' ||
    type === 'word_problem_percent' ||
    type === 'convert_then_check';

  return (
    <div className="question-card glass-card">
      <div className="topic-badge" style={{ borderColor: `${worldAccent}66`, color: worldAccent }}>
        {topicLabel}
      </div>

      <p className="question-text">{questionText}</p>

      {visual === 'diagram' && (
        <div className="question-visual">
          <FractionPercentBond
            numerator={numerator}
            denominator={denominator}
            percent={percent}
            missing={missingSlot || 'none'}
            animated
          />
        </div>
      )}
      {visual === 'numberline' && (
        <div className="question-visual">
          <PercentNumberLine value={lineValue} lower={lineLower} upper={lineUpper} />
        </div>
      )}

      {showHint && !confirmed && question.hint1 && (
        <HintBubble>{question.hint1}</HintBubble>
      )}

      {type === 'bracket_match' ? (
        <div className="number-line-options">
          {options.map((opt) => {
            let cls = '';
            if (confirmed) {
              if (opt === correctAnswer) cls = 'correct';
              else if (opt === selected) cls = 'wrong';
              else cls = 'disabled';
            } else if (selected === opt) {
              cls = 'selected';
            }
            return (
              <NumberLineOption
                key={opt}
                pairStr={opt}
                cls={cls}
                onClick={() => !confirmed && onSelect(opt)}
              />
            );
          })}
        </div>
      ) : (
        <div className="options-grid">
          {options.map((opt) => {
            let cls = 'option-btn';
            if (confirmed) {
              if (opt === correctAnswer) cls += ' correct';
              else if (opt === selected) cls += ' wrong';
              else cls += ' disabled';
            } else if (selected === opt) {
              cls += ' selected';
            }
            const label = isPercentOptions && typeof opt === 'number' ? `${opt}%` : opt;
            return (
              <button key={opt} className={cls} onClick={() => !confirmed && onSelect(opt)} disabled={confirmed}>
                {label}
              </button>
            );
          })}
        </div>
      )}

      {confirmed && explanation && (
        <div
          style={{
            marginTop: 12,
            padding: '10px 14px',
            background: 'rgba(255,255,255,0.06)',
            borderRadius: 'var(--radius-md)',
            fontSize: '0.9rem',
            color: 'rgba(255,255,255,0.85)',
          }}
        >
          💡 {explanation}
        </div>
      )}

      <div className="mascot-container" style={{ marginTop: 12 }}>
        <span className="mascot" aria-hidden="true">🦉</span>
        <div className="speech-bubble">
          {confirmed
            ? selected === correctAnswer
              ? 'Brilliant! You got it! 🎉'
              : "Keep going! Check Ollie's hint!"
            : 'Remember: Numerator ÷ Denominator × 100 = Percent!'}
        </div>
      </div>
    </div>
  );
}
