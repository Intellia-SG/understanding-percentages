// src/features/simulate/simulations/StationABoothPicker.jsx
// Station A (Aligned with Story Section A): Percent = Out of 100 & Selecting Items from Visual Trays
import React, { useState } from 'react';
import { playClickSound, playCorrectChime, playWrongSound, narrate } from '../../../utils/audio.js';
import { StarStickerIcon, CupcakeIllustration, BookmarkIllustration } from './FairArtwork.jsx';
import cupcakesImg from '../../../assets/sim/item_cupcakes.jpg';
import fairBoothsImg from '../../../assets/sim/fair_booths_scene.jpg';

const ORDERS = [
  {
    id: 0,
    customer: 'Maya (Class Party)',
    itemName: 'Star Stickers',
    total: 100,
    targetPct: 42,
    targetCount: 42,
    perItemPct: 1,
    kind: 'stickers',
    prompt: 'Select 42% of the 100 Star Stickers on the fair board!',
    tip: '10 stickers = 1 full row (10%). Each single sticker = 1%.',
  },
  {
    id: 1,
    customer: 'Leo (Bakery Tray)',
    itemName: 'Fair Cupcakes',
    total: 20,
    targetPct: 35,
    targetCount: 7,
    perItemPct: 5,
    kind: 'cupcakes',
    prompt: 'Select 35% of the 20 Cupcakes! (Each cupcake = 5%)',
    tip: 'Since 100% ÷ 20 cupcakes = 5% per cupcake, count by 5s: 5%, 10%... 35%!',
  },
  {
    id: 2,
    customer: 'Aisha (Reading Corner)',
    itemName: 'Bookmarks',
    total: 10,
    targetPct: 70,
    targetCount: 7,
    perItemPct: 10,
    kind: 'bookmarks',
    prompt: 'Select 70% of the 10 Bookmarks! (Each bookmark = 10%)',
    tip: 'Since 100% ÷ 10 bookmarks = 10% each, pick 7 bookmarks for 70%!',
  },
];

export default function StationABoothPicker({ onComplete, audioEnabled = true }) {
  const [orderIdx, setOrderIdx] = useState(0);
  const [selectedIndices, setSelectedIndices] = useState(() => new Set());
  const [statusMsg, setStatusMsg] = useState(null);
  const [solvedOrders, setSolvedOrders] = useState([false, false, false]);

  const order = ORDERS[orderIdx];
  const selectedCount = selectedIndices.size;
  const currentPct = Math.round((selectedCount / order.total) * 100);
  const remainingPct = 100 - currentPct;
  const allSolved = solvedOrders.every(Boolean);

  const toggleItem = (idx) => {
    playClickSound();
    setStatusMsg(null);
    setSelectedIndices((prev) => {
      const next = new Set(prev);
      if (next.has(idx)) next.delete(idx);
      else next.add(idx);
      return next;
    });
  };

  const toggleRowOfTen = (rowIdx) => {
    playClickSound();
    setStatusMsg(null);
    const start = rowIdx * 10;
    const rowItems = Array.from({ length: 10 }, (_, k) => start + k);
    setSelectedIndices((prev) => {
      const next = new Set(prev);
      const allRowOn = rowItems.every((id) => next.has(id));
      rowItems.forEach((id) => {
        if (allRowOn) next.delete(id);
        else next.add(id);
      });
      return next;
    });
  };

  const clearSelection = () => {
    playClickSound();
    setSelectedIndices(new Set());
    setStatusMsg(null);
  };

  const switchOrder = (idx) => {
    playClickSound();
    setOrderIdx(idx);
    setSelectedIndices(new Set());
    setStatusMsg(null);
  };

  const handleCheckOrder = () => {
    if (selectedCount === order.targetCount) {
      playCorrectChime();
      const nextSolved = [...solvedOrders];
      nextSolved[orderIdx] = true;
      setSolvedOrders(nextSolved);
      setStatusMsg({
        ok: true,
        text: `Perfect! ${selectedCount} out of ${order.total} ${order.itemName} = ${order.targetPct}% sold (${remainingPct}% remaining)!`,
      });
      if (audioEnabled) {
        narrate(`Awesome! ${selectedCount} out of ${order.total} equals ${order.targetPct} percent.`, true);
      }
    } else {
      playWrongSound();
      const diff = order.targetCount - selectedCount;
      setStatusMsg({
        ok: false,
        text:
          diff > 0
            ? `You picked ${selectedCount}/${order.total} (${currentPct}%). Add ${diff} more ${order.itemName.toLowerCase()} to reach ${order.targetPct}%!`
            : `You picked ${selectedCount}/${order.total} (${currentPct}%). Remove ${Math.abs(diff)} to match ${order.targetPct}%!`,
      });
    }
  };

  return (
    <div className="w-full h-full flex flex-col justify-between gap-2 text-white select-none overflow-y-auto">
      {/* 1. Order Tabs + Customer Prompt */}
      <div className="bg-[#120728]/95 border border-purple-400/30 rounded-2xl p-2.5 shadow-md shrink-0">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
          <div className="flex items-center gap-1.5">
            {ORDERS.map((o, idx) => (
              <button
                key={o.id}
                onClick={() => switchOrder(idx)}
                className={`px-2.5 py-1 rounded-xl text-xs font-display font-black border transition cursor-pointer flex items-center gap-1.5 ${
                  orderIdx === idx
                    ? 'bg-cyan-500/25 border-cyan-400 text-cyan-200 shadow-sm'
                    : solvedOrders[idx]
                    ? 'bg-emerald-950/50 border-emerald-400/50 text-emerald-300'
                    : 'bg-white/5 border-white/15 text-slate-300 hover:bg-white/10'
                }`}
              >
                <span>{solvedOrders[idx] ? '✅' : `Order ${idx + 1}`}</span>
                <span className="hidden sm:inline">· {o.targetPct}%</span>
              </button>
            ))}
          </div>

          <span className="text-[11px] font-mono font-black text-amber-300 bg-amber-400/15 px-2.5 py-0.5 rounded-full border border-amber-400/40">
            Goal: {order.targetPct}% ({order.targetCount}/{order.total})
          </span>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 bg-black/30 rounded-xl px-3 py-1.5">
          <div className="flex items-center gap-2.5 min-w-0">
            <img
              src={order.kind === 'cupcakes' ? cupcakesImg : fairBoothsImg}
              alt={order.itemName}
              className="w-10 h-10 rounded-lg object-cover border border-amber-400/40 shrink-0"
            />
            <span className="font-display font-black text-xs sm:text-sm text-amber-200">
              🎟️ {order.customer}: <span className="text-white">{order.prompt}</span>
            </span>
          </div>
          <span className="text-[11px] text-cyan-300 font-bold shrink-0">{order.tip}</span>
        </div>
      </div>

      {/* 2. Interactive Visual Tray (Left: Selectable Items, Right: Live Fair Receipt) */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-2.5 flex-1 min-h-0">
        {/* Left: Visual Item Tray */}
        <div className="md:col-span-8 bg-[#120728]/95 border-2 border-purple-400/35 rounded-2xl p-2.5 shadow-inner flex flex-col items-center justify-center min-h-[210px]">
          {order.kind === 'stickers' && (
            <div className="flex flex-col items-center gap-1 w-full">
              <div className="flex items-center justify-between w-full max-w-[340px] mb-0.5">
                <span className="text-[11px] font-bold text-slate-300">Tap stickers or click a +10% row:</span>
                <button
                  onClick={clearSelection}
                  className="text-[11px] font-bold text-rose-300 hover:text-rose-200 underline cursor-pointer"
                >
                  Clear
                </button>
              </div>
              <div className="flex flex-col gap-1 bg-[#0b041c] p-2 rounded-2xl border border-amber-400/30">
                {Array.from({ length: 10 }, (_, r) => (
                  <div key={r} className="flex items-center gap-1">
                    <button
                      onClick={() => toggleRowOfTen(r)}
                      title={`Toggle Row ${r + 1} (10 stickers = 10%)`}
                      className="w-8 h-5 rounded bg-purple-900/80 hover:bg-amber-400 hover:text-slate-950 text-[10px] font-mono font-black text-amber-300 border border-purple-400/40 cursor-pointer transition shrink-0"
                    >
                      +10
                    </button>
                    {Array.from({ length: 10 }, (_, c) => {
                      const idx = r * 10 + c;
                      const isOn = selectedIndices.has(idx);
                      return (
                        <button
                          key={idx}
                          onClick={() => toggleItem(idx)}
                          aria-label={`Sticker ${idx + 1}`}
                          className={`w-5 h-5 sm:w-6 sm:h-6 rounded-md flex items-center justify-center cursor-pointer transition ${
                            isOn
                              ? 'bg-amber-400/20 border border-amber-400 scale-105'
                              : 'bg-white/5 hover:bg-white/15 border border-white/10'
                          }`}
                        >
                          <StarStickerIcon active={isOn} size={17} />
                        </button>
                      );
                    })}
                  </div>
                ))}
              </div>
            </div>
          )}

          {order.kind === 'cupcakes' && (
            <div className="flex flex-col items-center gap-2 w-full">
              <div className="flex items-center justify-between w-full max-w-md">
                <span className="text-xs font-bold text-slate-300">Tap cupcakes on the tray (each = 5%):</span>
                <button onClick={clearSelection} className="text-xs font-bold text-rose-300 underline cursor-pointer">
                  Clear Tray
                </button>
              </div>
              <div className="grid grid-cols-5 gap-2 bg-[#0b041c] p-3 rounded-2xl border-2 border-pink-400/35 shadow-inner">
                {Array.from({ length: 20 }, (_, idx) => {
                  const isOn = selectedIndices.has(idx);
                  return (
                    <button
                      key={idx}
                      onClick={() => toggleItem(idx)}
                      className={`p-1.5 rounded-xl border-2 flex flex-col items-center justify-center cursor-pointer transition ${
                        isOn
                          ? 'bg-pink-500/25 border-amber-400 shadow-[0_0_12px_rgba(250,204,21,0.45)] scale-105'
                          : 'bg-white/5 hover:bg-white/10 border-white/15 opacity-75'
                      }`}
                    >
                      <CupcakeIllustration active={isOn} flavor={idx} size={36} />
                      <span className={`text-[9px] font-mono font-black ${isOn ? 'text-amber-300' : 'text-slate-400'}`}>
                        5%
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {order.kind === 'bookmarks' && (
            <div className="flex flex-col items-center gap-2 w-full">
              <div className="flex items-center justify-between w-full max-w-md">
                <span className="text-xs font-bold text-slate-300">Tap bookmarks on the stand (each = 10%):</span>
                <button onClick={clearSelection} className="text-xs font-bold text-rose-300 underline cursor-pointer">
                  Clear Rack
                </button>
              </div>
              <div className="grid grid-cols-5 gap-2.5 bg-[#0b041c] p-3.5 rounded-2xl border-2 border-cyan-400/35 shadow-inner">
                {Array.from({ length: 10 }, (_, idx) => {
                  const isOn = selectedIndices.has(idx);
                  return (
                    <button
                      key={idx}
                      onClick={() => toggleItem(idx)}
                      className={`p-2 rounded-xl border-2 flex flex-col items-center justify-center cursor-pointer transition ${
                        isOn
                          ? 'bg-cyan-500/25 border-amber-400 shadow-[0_0_12px_rgba(250,204,21,0.45)] scale-105'
                          : 'bg-white/5 hover:bg-white/10 border-white/15 opacity-75'
                      }`}
                    >
                      <BookmarkIllustration active={isOn} colorIdx={idx} size={42} />
                      <span className={`text-[10px] font-mono font-black mt-0.5 ${isOn ? 'text-amber-300' : 'text-slate-400'}`}>
                        10%
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Right: Live Booth Order Meter & Check */}
        <div className="md:col-span-4 bg-[#120728]/95 border border-purple-400/30 rounded-2xl p-3 shadow-md flex flex-col justify-between gap-2">
          <div className="flex flex-col gap-2">
            <span className="font-display font-black text-xs text-amber-300 uppercase tracking-wider">
              🧾 Live Booth Counter
            </span>

            <div className="bg-[#0b041c] border border-white/15 rounded-xl p-2.5 flex flex-col gap-1.5">
              <div className="flex justify-between text-xs font-bold">
                <span className="text-slate-300">Items Selected:</span>
                <span className="font-mono font-black text-amber-300">
                  {selectedCount} / {order.total}
                </span>
              </div>
              <div className="flex justify-between text-xs font-bold">
                <span className="text-slate-300">Out of 100 Scale:</span>
                <span className="font-mono font-black text-cyan-300">
                  {currentPct} / 100
                </span>
              </div>
              <div className="flex justify-between text-xs font-bold border-t border-white/10 pt-1">
                <span className="text-slate-300">Percent Sold:</span>
                <span className="font-display font-black text-base text-emerald-300">{currentPct}%</span>
              </div>
              <div className="flex justify-between text-[11px] font-bold">
                <span className="text-slate-400">Left on Display:</span>
                <span className="font-mono text-slate-300">{remainingPct}%</span>
              </div>
            </div>

            {/* Live Fill Bar */}
            <div className="w-full h-3.5 bg-white/10 rounded-full overflow-hidden border border-white/15">
              <div
                style={{ width: `${currentPct}%` }}
                className="h-full bg-gradient-to-r from-amber-400 to-emerald-400 transition-all duration-200"
              />
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <button
              onClick={handleCheckOrder}
              className="btn-gold font-display font-black text-xs sm:text-sm py-2 px-4 rounded-full w-full shadow-lg cursor-pointer"
            >
              Pack Customer Order ✓
            </button>

            {solvedOrders[orderIdx] && orderIdx < ORDERS.length - 1 && (
              <button
                onClick={() => switchOrder(orderIdx + 1)}
                className="btn-secondary text-xs py-1.5 px-4 rounded-full w-full cursor-pointer border-emerald-400/50 text-emerald-200"
              >
                Next Customer Order →
              </button>
            )}
          </div>
        </div>
      </div>

      {/* 3. Feedback / Completion Bar */}
      {(statusMsg || allSolved) && (
        <div
          className={`rounded-xl px-3.5 py-2 border-2 flex flex-wrap items-center justify-between gap-2 shrink-0 fade-in-up ${
            allSolved || statusMsg?.ok
              ? 'bg-emerald-950/90 border-emerald-400/70 text-emerald-200'
              : 'bg-rose-950/90 border-rose-400/70 text-rose-200'
          }`}
        >
          <span className="text-xs sm:text-sm font-extrabold">
            {statusMsg?.text || 'All 3 Fair Booth orders packed accurately!'}
          </span>
          {allSolved && (
            <button
              onClick={() => {
                playCorrectChime();
                onComplete?.(3);
              }}
              className="btn-gold font-display font-black text-xs py-1.5 px-5 rounded-full shadow-lg hover:scale-105 transition cursor-pointer shrink-0"
            >
              Complete Station A ✓
            </button>
          )}
        </div>
      )}
    </div>
  );
}
