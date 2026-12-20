// src/features/simulate/simulations/StationCCashRegister.jsx
// Station C (Aligned with Story Section C): Fair Flash Sale Cash Register (Percent of a Number & Discounts)
import React, { useState } from 'react';
import { playClickSound, playCorrectChime, playWrongSound, narrate } from '../../../utils/audio.js';
import bottleImg from '../../../assets/sim/item_bottle.jpg';
import scienceKitImg from '../../../assets/sim/item_science_kit.jpg';
import backpackImg from '../../../assets/sim/item_backpack.jpg';

const SALE_ITEMS = [
  {
    id: 'bottle',
    name: 'Star Water Bottle',
    image: bottleImg,
    price: 20,
    discountPct: 25,
    saved: 5,
    finalPrice: 15,
    parts: 4,
    partLabel: '25% (1/4)',
    partValue: 5,
    hint: '25% is 1 quarter! Divide $20 by 4 to get how much you save, then subtract from $20.',
  },
  {
    id: 'sciencekit',
    name: 'Science Explorer Kit',
    image: scienceKitImg,
    price: 40,
    discountPct: 20,
    saved: 8,
    finalPrice: 32,
    parts: 10,
    partLabel: '10%',
    partValue: 4,
    hint: '10% of $40 is $4 ($40 ÷ 10). So 20% is 2 × $4 = $8 saved!',
  },
  {
    id: 'backpack',
    name: 'Cosmic Backpack',
    image: backpackImg,
    price: 50,
    discountPct: 40,
    saved: 20,
    finalPrice: 30,
    parts: 10,
    partLabel: '10%',
    partValue: 5,
    hint: '10% of $50 is $5 ($50 ÷ 10). So 40% is 4 × $5 = $20 saved!',
  },
];

export default function StationCCashRegister({ onComplete, audioEnabled = true }) {
  const [itemIdx, setItemIdx] = useState(0);
  const [activeField, setActiveField] = useState('saved'); // 'saved' | 'final'
  const [savedInput, setSavedInput] = useState('');
  const [finalInput, setFinalInput] = useState('');
  const [feedback, setFeedback] = useState(null);
  const [completedItems, setCompletedItems] = useState([false, false, false]);

  const item = SALE_ITEMS[itemIdx];
  const allCompleted = completedItems.every(Boolean);

  const selectShelfItem = (idx) => {
    playClickSound();
    setItemIdx(idx);
    setSavedInput('');
    setFinalInput('');
    setActiveField('saved');
    setFeedback(null);
  };

  const handleKey = (key) => {
    playClickSound();
    setFeedback(null);
    const setter = activeField === 'saved' ? setSavedInput : setFinalInput;
    const current = activeField === 'saved' ? savedInput : finalInput;

    if (key === '⌫') {
      setter(current.slice(0, -1));
    } else if (key === 'C') {
      setter('');
    } else if (current.length < 3) {
      setter(current + key);
    }
  };

  const handleRingUp = () => {
    if (!savedInput || !finalInput) {
      playWrongSound();
      setFeedback({ ok: false, text: 'Enter both Money Saved ($) and Final Sale Price ($)!' });
      return;
    }

    const sVal = Number(savedInput);
    const fVal = Number(finalInput);

    if (sVal === item.saved && fVal === item.finalPrice) {
      playCorrectChime();
      const next = [...completedItems];
      next[itemIdx] = true;
      setCompletedItems(next);
      setFeedback({
        ok: true,
        text: `Receipt Printed! ${item.discountPct}% of $${item.price} = $${item.saved} saved → Pay $${item.finalPrice}!`,
      });
      if (audioEnabled) {
        narrate(`Sale complete! ${item.discountPct} percent off $${item.price} saves $${item.saved}, making the sale price $${item.finalPrice}.`, true);
      }
    } else if (sVal !== item.saved) {
      playWrongSound();
      setActiveField('saved');
      setFeedback({
        ok: false,
        text: `Check Money Saved: ${item.hint}`,
      });
    } else {
      playWrongSound();
      setActiveField('final');
      setFeedback({
        ok: false,
        text: `Money Saved ($${item.saved}) is right! Now subtract $${item.saved} from $${item.price} for the Final Sale Price.`,
      });
    }
  };

  const shadedBlocks = item.parts === 4 ? 1 : item.discountPct / 10;

  return (
    <div className="w-full h-full flex flex-col justify-between gap-2 text-white select-none overflow-y-auto">
      {/* 1. Flash Sale Shelf — Select Item Directly */}
      <div className="bg-[#120728]/95 border border-purple-400/30 rounded-2xl p-2 shadow-md shrink-0">
        <div className="flex items-center justify-between mb-1.5 px-1">
          <span className="font-display font-black text-xs text-amber-300 uppercase tracking-wide">
            🏷️ Step 1: Select an Item from the Fair Flash Sale Shelf
          </span>
          <span className="text-[11px] font-mono font-bold text-cyan-300">
            {completedItems.filter(Boolean).length} / 3 Checked Out
          </span>
        </div>

        <div className="grid grid-cols-3 gap-2">
          {SALE_ITEMS.map((prod, idx) => {
            const isSelected = idx === itemIdx;
            const isDone = completedItems[idx];
            return (
              <button
                key={prod.id}
                onClick={() => selectShelfItem(idx)}
                className={`p-2 rounded-xl border-2 flex items-center gap-2 transition cursor-pointer text-left ${
                  isSelected
                    ? 'bg-[#281458] border-amber-400 shadow-[0_0_14px_rgba(250,204,21,0.35)]'
                    : isDone
                    ? 'bg-emerald-950/40 border-emerald-400/50'
                    : 'bg-white/5 hover:bg-white/10 border-white/15'
                }`}
              >
                <div className="shrink-0">
                  <img src={prod.image} alt={prod.name} className="w-12 h-12 rounded-xl object-cover border border-white/20" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-1">
                    <span className="font-display font-black text-[11px] sm:text-xs text-white truncate">
                      {prod.name}
                    </span>
                    {isDone && <span className="text-xs">✅</span>}
                  </div>
                  <div className="flex items-center gap-1.5 mt-0.5 flex-wrap">
                    <span className="font-mono font-black text-xs text-amber-300">${prod.price}</span>
                    <span className="text-[10px] font-black bg-rose-500/25 text-rose-200 border border-rose-400/40 px-1.5 py-0.2 rounded-full">
                      {prod.discountPct}% OFF
                    </span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* 2. Interactive Visual Price Bar + Cash Register Keypad */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-2.5 flex-1 min-h-0">
        {/* Left: Visual Price Breakdown & Input Boxes (7 cols) */}
        <div className="md:col-span-7 bg-[#120728]/95 border border-purple-400/30 rounded-2xl p-2.5 shadow-md flex flex-col justify-between gap-2">
          <div className="flex items-center gap-3 bg-[#0b041c] border border-white/10 rounded-xl p-2">
            <img src={item.image} alt={item.name} className="w-14 h-14 rounded-xl object-cover border border-amber-400/40 shrink-0" />
            <div className="flex-1 min-w-0">
              <div className="font-display font-black text-sm text-white">
                {item.name} — <span className="text-amber-300">${item.price}</span>{' '}
                <span className="text-rose-300">({item.discountPct}% OFF)</span>
              </div>
              <p className="text-[11px] text-slate-300 font-semibold leading-tight mt-0.5">
                {item.hint}
              </p>
            </div>
          </div>

          {/* Visual Equal Parts Bar */}
          <div className="bg-[#0b041c] border border-white/10 rounded-xl p-2">
            <div className="flex justify-between text-[11px] font-bold text-slate-300 mb-1">
              <span>Whole Price (${item.price} = 100%)</span>
              <span className="text-cyan-300 font-mono">Each block = {item.partLabel} (${item.partValue})</span>
            </div>
            <div
              className="grid gap-1"
              style={{ gridTemplateColumns: `repeat(${item.parts}, minmax(0, 1fr))` }}
            >
              {Array.from({ length: item.parts }, (_, i) => {
                const isDiscountBlock = i < shadedBlocks;
                return (
                  <div
                    key={i}
                    className={`h-7 rounded-md border flex items-center justify-center font-mono font-black text-[10px] ${
                      isDiscountBlock
                        ? 'bg-rose-500/35 border-rose-400 text-rose-200'
                        : 'bg-emerald-500/20 border-emerald-400/40 text-emerald-200'
                    }`}
                  >
                    ${item.partValue}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Two Register Fields */}
          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={() => {
                playClickSound();
                setActiveField('saved');
              }}
              className={`p-2 rounded-xl border-2 text-left cursor-pointer transition ${
                activeField === 'saved'
                  ? 'bg-amber-400/15 border-amber-400 shadow-[0_0_12px_rgba(250,204,21,0.3)]'
                  : 'bg-[#0b041c] border-white/15 hover:border-white/30'
              }`}
            >
              <span className="text-[11px] font-bold text-rose-300 block">
                1. Money Saved ({item.discountPct}% of ${item.price})
              </span>
              <span className="font-mono font-black text-lg text-white">
                ${savedInput || '__'}
              </span>
            </button>

            <button
              onClick={() => {
                playClickSound();
                setActiveField('final');
              }}
              className={`p-2 rounded-xl border-2 text-left cursor-pointer transition ${
                activeField === 'final'
                  ? 'bg-amber-400/15 border-amber-400 shadow-[0_0_12px_rgba(250,204,21,0.3)]'
                  : 'bg-[#0b041c] border-white/15 hover:border-white/30'
              }`}
            >
              <span className="text-[11px] font-bold text-emerald-300 block">
                2. Sale Price (${item.price} - Saved)
              </span>
              <span className="font-mono font-black text-lg text-white">
                ${finalInput || '__'}
              </span>
            </button>
          </div>
        </div>

        {/* Right: Cash Register Keypad (5 cols) */}
        <div className="md:col-span-5 bg-[#120728]/95 border border-purple-400/30 rounded-2xl p-2.5 shadow-md flex flex-col justify-between gap-1.5">
          <div className="text-center text-[11px] font-bold text-cyan-300">
            Typing into: <span className="text-amber-300">{activeField === 'saved' ? '1. Money Saved ($)' : '2. Sale Price ($)'}</span>
          </div>

          <div className="grid grid-cols-3 gap-1.5 flex-1">
            {['1', '2', '3', '4', '5', '6', '7', '8', '9', 'C', '0', '⌫'].map((k) => (
              <button
                key={k}
                onClick={() => handleKey(k)}
                className={`rounded-xl font-display font-black text-base py-1.5 border transition cursor-pointer ${
                  k === '⌫' || k === 'C'
                    ? 'bg-rose-950/60 hover:bg-rose-900/80 border-rose-400/40 text-rose-200'
                    : 'bg-white/10 hover:bg-white/20 border-white/15 text-white'
                }`}
              >
                {k}
              </button>
            ))}
          </div>

          <button
            onClick={handleRingUp}
            className="btn-gold font-display font-black text-xs sm:text-sm py-2 px-4 rounded-full w-full shadow-lg cursor-pointer"
          >
            Ring Up Sale ✓
          </button>
        </div>
      </div>

      {/* 3. Feedback / Completion Bar */}
      {(feedback || allCompleted) && (
        <div
          className={`rounded-xl px-3.5 py-2 border-2 flex flex-wrap items-center justify-between gap-2 shrink-0 fade-in-up ${
            allCompleted || feedback?.ok
              ? 'bg-emerald-950/90 border-emerald-400/70 text-emerald-200'
              : 'bg-rose-950/90 border-rose-400/70 text-rose-200'
          }`}
        >
          <span className="text-xs sm:text-sm font-extrabold">
            {feedback?.text || 'All 3 Flash Sale receipts printed!'}
          </span>

          <div className="flex items-center gap-2 ml-auto">
            {completedItems[itemIdx] && itemIdx < SALE_ITEMS.length - 1 && (
              <button
                onClick={() => selectShelfItem(itemIdx + 1)}
                className="btn-secondary text-xs py-1 px-3.5 rounded-full cursor-pointer"
              >
                Next Item →
              </button>
            )}
            {allCompleted && (
              <button
                onClick={() => {
                  playCorrectChime();
                  onComplete?.(3);
                }}
                className="btn-gold font-display font-black text-xs py-1.5 px-5 rounded-full shadow-lg hover:scale-105 transition cursor-pointer"
              >
                Complete Station C ✓
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
