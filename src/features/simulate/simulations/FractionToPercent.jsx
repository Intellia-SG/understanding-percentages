// src/features/simulate/simulations/FractionToPercent.jsx
import React, { useState, useEffect } from 'react';
import Button from '../../../components/Button.jsx';
import { sounds } from '../../../utils/audio.js';

const ROUNDS = 3;
const DENOMS = [2, 4, 5, 10, 20];

function randInt(min, max) { return Math.floor(Math.random() * (max - min + 1)) + min; }
function pick(arr) { return arr[randInt(0, arr.length - 1)]; }

function genFraction() {
  const d = pick(DENOMS);
  const n = randInt(1, d - 1);
  const pct = n * (100 / d);
  return { n, d, pct };
}

function genRound() {
  const f1 = genFraction();
  const f2 = genFraction();
  return { f1, f2, sum: f1.pct + f2.pct };
}

function genOptions(sum) {
  const opts = new Set([sum]);
  for (const off of [5, -5, 10, -10, 15]) {
    if (opts.size >= 4) break;
    const c = sum + off;
    if (c >= 0) opts.add(c);
  }
  while (opts.size < 4) opts.add(Math.max(0, sum + randInt(-20, 20)));
  return [...opts].sort(() => Math.random() - 0.5);
}

export default function FractionToPercent({ onComplete }) {
  const [round, setRound]         = useState(0);
  const [setup, setSetup]         = useState(null);
  const [revealed, setRevealed]   = useState(0);
  const [options, setOptions]     = useState([]);
  const [selected, setSelected]   = useState(null);
  const [confirmed, setConfirmed] = useState(false);
  const [score, setScore]         = useState(0);

  const newRound = () => {
    const s = genRound();
    setSetup(s); setRevealed(0); setSelected(null); setConfirmed(false);
    setOptions(genOptions(s.sum));
  };
  useEffect(() => { newRound(); }, []);
  if (!setup) return null;

  const bothRevealed = revealed >= 2;
  const isCorrect = selected === setup.sum;

  const tapCard = (i) => {
    if (i === revealed) { sounds.click(); setRevealed(r => r + 1); }
  };
  const handleConfirm = () => {
    if (!selected || confirmed) return;
    setConfirmed(true);
    isCorrect ? (sounds.correct(), setScore(s => s + 1)) : sounds.wrong();
  };
  const handleNext = () => {
    const next = round + 1;
    if (next >= ROUNDS) { onComplete?.(score); return; }
    setRound(next); newRound();
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', width: '100%', flex: 1, minHeight: 0 }}>

      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6,
        fontSize: '0.78rem', color: 'var(--color-text-muted)', fontFamily: 'var(--font-display)', fontWeight: 700 }}>
        <span>Round {round + 1} / {ROUNDS}</span>
        <span>Score: {score}/{round}</span>
      </div>

      <p className="sim-instruction">
        {bothRevealed ? 'Add the percents — what is the total?' : 'Tap each card to convert it to a percent!'}
      </p>

      <div style={{ fontSize: '0.9rem', fontWeight: 800, textAlign: 'center', color: 'rgba(255,255,255,0.75)', marginBottom: 6 }}>
        💡 Tap each card to flip it from a fraction into a percent!
      </div>

      <div className="basket-row">
        {[setup.f1, setup.f2].map((f, i) => (
          <div key={i} className={`basket-item${i < revealed ? ' filled' : ''}`} onClick={() => tapCard(i)}>
            <div className="basket-icon" style={{ fontFamily: 'var(--font-display)', fontWeight: 700 }}>
              {f.n}/{f.d}
            </div>
            <div className="basket-count">{i < revealed ? `→ ${f.pct}%` : 'tap to convert'}</div>
          </div>
        ))}
      </div>

      {bothRevealed && (
        <>
          <div className="running-sentence">{setup.f1.pct}% + {setup.f2.pct}% = ?</div>

          <div className="options-grid">
            {options.map(opt => {
              let cls = 'option-btn';
              if (confirmed) {
                if (opt === setup.sum) cls += ' correct';
                else if (opt === selected) cls += ' wrong';
                else cls += ' disabled';
              } else if (selected === opt) cls += ' selected';
              return (
                <button key={opt} className={cls} onClick={() => !confirmed && setSelected(opt)}>
                  {opt}%
                </button>
              );
            })}
          </div>

          {/* Check Answer sits right below the options, not at the bottom */}
          {!confirmed && (
            <div style={{ marginTop: 10, flexShrink: 0 }}>
              <Button variant="primary" size="sm" onClick={handleConfirm} disabled={!selected} style={{ width: '100%' }}>
                Check Answer ✓
              </Button>
            </div>
          )}
        </>
      )}

      <div style={{ marginTop: 'auto', paddingTop: 8, flexShrink: 0 }}>
        {confirmed && (
          <>
            <div style={{
              padding: '8px 14px', borderRadius: 'var(--radius-md)', marginBottom: 8,
              background: isCorrect ? 'rgba(0,230,118,0.12)' : 'rgba(255,82,82,0.12)',
              border: `1px solid ${isCorrect ? 'rgba(0,230,118,0.4)' : 'rgba(255,82,82,0.4)'}`,
              fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '0.88rem', textAlign: 'center',
            }}>
              {isCorrect ? '🎉 Correct! Converting first makes adding easy!' : `❌ Answer: ${setup.sum}%`}
            </div>
            <Button variant="primary" size="sm" onClick={handleNext} style={{ width: '100%' }}>
              {round + 1 >= ROUNDS ? 'Finish ⭐' : 'Next Round →'}
            </Button>
          </>
        )}
      </div>
    </div>
  );
}
