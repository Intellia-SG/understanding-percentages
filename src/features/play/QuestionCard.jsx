// src/features/play/QuestionCard.jsx
import React from 'react';
import PercentLineDiagram from '../../components/PercentLineDiagram.jsx';
import PercentGrid from '../../components/PercentGrid.jsx';
import { playClickSound } from '../../utils/audio.js';

function GridMatchOption({ opt, selected, disabled, onClick, idx }) {
  const isSelected = selected === opt.key;
  return (
    <button
      disabled={disabled}
      onClick={() => {
        playClickSound();
        onClick(opt.key);
      }}
      className={`p-3 rounded-2xl border-2 flex flex-col items-center justify-center gap-1.5 transition cursor-pointer ${
        isSelected
          ? 'border-amber-400 bg-[#351b68] shadow-[0_0_18px_rgba(250,204,21,0.5)] scale-[1.02]'
          : 'border-white/15 bg-[#170b33]/90 hover:border-amber-400/50 hover:bg-[#201042]'
      } disabled:cursor-not-allowed`}
    >
      <PercentGrid percent={opt.percent} compact showCaption={false} />
      <span className="text-xs font-mono font-black text-slate-300">
        Option {String.fromCharCode(65 + idx)}
      </span>
    </button>
  );
}

export default function QuestionCard({
  question,
  selectedOption = null,
  onSelectOption,
  showHints = false,
  hintLevel = 0,
  onUseHint,
  disabled = false,
}) {
  if (!question) return null;

  const {
    type, questionText, visual, options,
    lowerDisplay, upperDisplay, position, value, gridPercent, matchOptions,
  } = question;

  const topicLabel = type ? type.replace(/_/g, ' ') : 'Percentages';

  return (
    <div className="w-full flex flex-col items-center gap-2.5 sm:gap-3 max-w-3xl sm:max-w-4xl my-auto">
      {/* Concept Tag Pill */}
      <div className="inline-flex items-center gap-2 bg-[#2a1752] border border-purple-400/40 px-3.5 py-1 rounded-full text-purple-200 text-xs sm:text-sm font-bold uppercase tracking-wider shrink-0">
        <span>💯</span>
        <span>{topicLabel}</span>
      </div>

      {/* Main Question Text */}
      <h3 className="font-display font-black text-lg sm:text-xl md:text-2xl text-white text-center leading-snug max-w-3xl shrink-0 px-2">
        {questionText}
      </h3>

      {/* Visual Aid */}
      {visual === 'percline' && (
        <div className="w-full max-w-md bg-[#120726]/90 border-2 border-purple-400/35 rounded-2xl p-2.5 flex items-center justify-center shadow-xl shrink-0">
          <PercentLineDiagram
            lowerDisplay={lowerDisplay}
            upperDisplay={upperDisplay}
            valueDisplay={`${value}%`}
            position={position}
            animated
          />
        </div>
      )}

      {visual === 'grid' && (
        <div className="w-full max-w-xs bg-[#120726]/90 border-2 border-purple-400/35 rounded-2xl p-2.5 flex items-center justify-center shadow-xl shrink-0">
          <PercentGrid percent={gridPercent ?? value} />
        </div>
      )}

      {/* Hint Banner (Guided Mode) */}
      {hintLevel > 0 && (
        <div className="w-full max-w-2xl bg-amber-950/70 border border-amber-400/60 rounded-xl p-2.5 sm:p-3 text-left fade-in-up shrink-0">
          <div className="flex items-center gap-2 text-amber-300 font-bold text-xs uppercase mb-1">
            <span>💡</span>
            <span>Percy&apos;s Clue #{hintLevel}</span>
          </div>
          <p className="text-xs sm:text-sm text-slate-100 font-extrabold leading-snug">
            {hintLevel === 1 ? question.hint1 : question.hint2}
          </p>
        </div>
      )}

      {/* Answer Options */}
      {type === 'match_grid' ? (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 w-full max-w-2xl shrink-0">
          {matchOptions.map((opt, idx) => (
            <GridMatchOption
              key={opt.key}
              opt={opt}
              idx={idx}
              selected={selectedOption}
              disabled={disabled}
              onClick={onSelectOption}
            />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3 w-full max-w-2xl sm:max-w-3xl shrink-0">
          {options.map((opt, idx) => {
            const isSelected = selectedOption === opt;
            return (
              <button
                key={String(opt)}
                disabled={disabled}
                onClick={() => {
                  playClickSound();
                  onSelectOption(opt);
                }}
                className={`py-2.5 sm:py-3 px-4 sm:px-5 rounded-2xl border-2 font-display font-black text-sm sm:text-base flex items-center justify-between text-left transition-all duration-150 cursor-pointer ${
                  isSelected
                    ? 'border-amber-400 bg-[#351b68] text-white shadow-[0_0_18px_rgba(250,204,21,0.5)] scale-[1.02]'
                    : 'border-white/15 bg-[#170b33]/90 text-slate-100 hover:border-amber-400/50 hover:bg-[#201042]'
                } disabled:cursor-not-allowed`}
              >
                <span className="flex-1 font-bold">{opt}</span>
                <span className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-white/10 flex items-center justify-center text-xs sm:text-sm text-slate-200 ml-2 shrink-0">
                  {String.fromCharCode(65 + idx)}
                </span>
              </button>
            );
          })}
        </div>
      )}

      {/* Hint Button */}
      {showHints && hintLevel < 2 && (
        <button
          onClick={onUseHint}
          disabled={disabled}
          className="text-xs sm:text-sm text-amber-300 hover:text-amber-200 font-extrabold flex items-center gap-1.5 underline cursor-pointer mt-0.5 shrink-0"
        >
          <span>💡 Need a hint? ({2 - hintLevel} remaining)</span>
        </button>
      )}
    </div>
  );
}
