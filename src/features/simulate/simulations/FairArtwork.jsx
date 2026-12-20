// src/features/simulate/simulations/FairArtwork.jsx
// High-detail custom vector illustrations for School Fair simulations (Stations A, B, C)
import React from 'react';

export function StarStickerIcon({ active = false, size = 20 }) {
  const uid = React.useId();
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true">
      <defs>
        <linearGradient id={`starGrad_${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fef08a" />
          <stop offset="55%" stopColor="#facc15" />
          <stop offset="100%" stopColor="#d97706" />
        </linearGradient>
      </defs>
      <path
        d="M16 2.5 L20.1 10.9 L29.4 12.2 L22.7 18.7 L24.3 27.9 L16 23.5 L7.7 27.9 L9.3 18.7 L2.6 12.2 L11.9 10.9 Z"
        fill={active ? `url(#starGrad_${uid})` : 'rgba(255,255,255,0.12)'}
        stroke={active ? '#fef9c3' : 'rgba(255,255,255,0.25)'}
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      {active && (
        <circle cx="13.2" cy="11.5" r="1.4" fill="#ffffff" opacity="0.85" />
      )}
    </svg>
  );
}

export function CupcakeIllustration({ active = false, flavor = 0, size = 40 }) {
  const frosting = flavor % 3 === 0 ? '#f472b6' : flavor % 3 === 1 ? '#38bdf8' : '#fde047';
  const liner = flavor % 2 === 0 ? '#a855f7' : '#ec4899';
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true">
      {/* Cupcake wrapper */}
      <path
        d="M12 26 L36 26 L32 42 L16 42 Z"
        fill={active ? liner : 'rgba(255,255,255,0.1)'}
        stroke={active ? '#fbcfe8' : 'rgba(255,255,255,0.25)'}
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <line x1="18" y1="26" x2="19.5" y2="42" stroke="rgba(0,0,0,0.22)" strokeWidth="1.2" />
      <line x1="24" y1="26" x2="24" y2="42" stroke="rgba(0,0,0,0.22)" strokeWidth="1.2" />
      <line x1="30" y1="26" x2="28.5" y2="42" stroke="rgba(0,0,0,0.22)" strokeWidth="1.2" />
      {/* Frosting swirl */}
      <path
        d="M10 26 C8 21, 14 16, 24 14 C34 16, 40 21, 38 26 C35 28, 30 27, 24 27 C18 27, 13 28, 10 26 Z"
        fill={active ? frosting : 'rgba(255,255,255,0.16)'}
        stroke={active ? '#ffffff' : 'rgba(255,255,255,0.3)'}
        strokeWidth="1.4"
      />
      <path
        d="M15 18 C15 12, 20 9, 24 9 C28 9, 33 12, 33 18"
        fill={active ? frosting : 'rgba(255,255,255,0.12)'}
        stroke={active ? '#ffffff' : 'rgba(255,255,255,0.25)'}
        strokeWidth="1.3"
      />
      {/* Cherry */}
      <circle cx="24" cy="8.5" r="3.2" fill={active ? '#ef4444' : 'rgba(255,255,255,0.22)'} />
      {active && <circle cx="23" cy="7.5" r="1" fill="#fecaca" />}
      {/* Sprinkles */}
      {active && (
        <>
          <rect x="17" y="20" width="3" height="1.4" rx="0.7" fill="#fef08a" transform="rotate(-20 17 20)" />
          <rect x="27" y="21" width="3" height="1.4" rx="0.7" fill="#4ade80" transform="rotate(25 27 21)" />
          <rect x="22" y="15" width="3" height="1.4" rx="0.7" fill="#ffffff" transform="rotate(10 22 15)" />
        </>
      )}
    </svg>
  );
}

export function BookmarkIllustration({ active = false, colorIdx = 0, size = 44 }) {
  const colors = ['#f472b6', '#38bdf8', '#4ade80', '#fb923c', '#c084fc'];
  const c = colors[colorIdx % colors.length];
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true">
      {/* Ribbon top */}
      <path
        d="M21 4 C19 1, 29 1, 27 4"
        fill="none"
        stroke={active ? '#facc15' : 'rgba(255,255,255,0.25)'}
        strokeWidth="2"
        strokeLinecap="round"
      />
      {/* Bookmark body */}
      <path
        d="M14 7 L34 7 L34 42 L24 35 L14 42 Z"
        fill={active ? c : 'rgba(255,255,255,0.1)'}
        stroke={active ? '#ffffff' : 'rgba(255,255,255,0.28)'}
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <circle cx="24" cy="12" r="2" fill={active ? '#0f172a' : 'rgba(255,255,255,0.25)'} />
      {/* Mini star emblem */}
      <path
        d="M24 18 L25.6 21.5 L29.4 22 L26.6 24.6 L27.3 28.4 L24 26.5 L20.7 28.4 L21.4 24.6 L18.6 22 L22.4 21.5 Z"
        fill={active ? '#fef08a' : 'rgba(255,255,255,0.2)'}
      />
    </svg>
  );
}

export function LemonadePitcherSvg({ fillPct = 50, size = 76 }) {
  const uid = React.useId();
  const clamped = Math.max(0, Math.min(100, fillPct));
  const liquidH = (clamped / 100) * 52;
  const liquidY = 66 - liquidH;

  return (
    <svg width={size} height={size} viewBox="0 0 84 84" aria-hidden="true">
      <defs>
        <clipPath id={`pitcherClip_${uid}`}>
          <rect x="20" y="14" width="38" height="54" rx="8" />
        </clipPath>
      </defs>
      {/* Handle */}
      <path d="M58 24 C69 24, 70 52, 58 52" fill="none" stroke="#bae6fd" strokeWidth="4" strokeLinecap="round" opacity="0.7" />
      {/* Glass body */}
      <rect x="20" y="14" width="38" height="54" rx="8" fill="rgba(255,255,255,0.08)" stroke="#bae6fd" strokeWidth="2.4" />
      {/* Lemonade fill */}
      <g clipPath={`url(#pitcherClip_${uid})`}>
        <rect x="20" y={liquidY} width="38" height={liquidH + 4} fill="#facc15" opacity="0.88" />
        {clamped > 0 && (
          <ellipse cx="39" cy={liquidY} rx="19" ry="3" fill="#fef08a" />
        )}
        {/* Lemon slice & ice */}
        {clamped >= 25 && (
          <>
            <circle cx="31" cy={Math.min(58, liquidY + 10)} r="5" fill="#fde047" stroke="#eab308" strokeWidth="1.2" />
            <rect x="42" y={Math.min(55, liquidY + 7)} width="7" height="7" rx="1.5" fill="rgba(255,255,255,0.55)" transform="rotate(15 45 55)" />
          </>
        )}
      </g>
      {/* Measurement ticks (25%, 50%, 75%) */}
      <line x1="20" y1="53" x2="27" y2="53" stroke="rgba(255,255,255,0.65)" strokeWidth="1.4" />
      <line x1="20" y1="40" x2="29" y2="40" stroke="rgba(255,255,255,0.8)" strokeWidth="1.6" />
      <line x1="20" y1="27" x2="27" y2="27" stroke="rgba(255,255,255,0.65)" strokeWidth="1.4" />
      {/* Straw */}
      <line x1="46" y1="6" x2="36" y2="58" stroke="#f472b6" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

export function PizzaVisualSvg({ totalSlices = 5, shadedSlices = 3, size = 76 }) {
  const cx = 42;
  const cy = 42;
  const r = 32;

  const slices = Array.from({ length: totalSlices }, (_, i) => {
    const startAngle = (i * 2 * Math.PI) / totalSlices - Math.PI / 2;
    const endAngle = ((i + 1) * 2 * Math.PI) / totalSlices - Math.PI / 2;
    const x1 = cx + r * Math.cos(startAngle);
    const y1 = cy + r * Math.sin(startAngle);
    const x2 = cx + r * Math.cos(endAngle);
    const y2 = cy + r * Math.sin(endAngle);
    const largeArc = endAngle - startAngle > Math.PI ? 1 : 0;
    const d = `M ${cx} ${cy} L ${x1} ${y1} A ${r} ${r} 0 ${largeArc} 1 ${x2} ${y2} Z`;
    const midAngle = (startAngle + endAngle) / 2;
    const pepX = cx + r * 0.56 * Math.cos(midAngle);
    const pepY = cy + r * 0.56 * Math.sin(midAngle);
    const isFilled = i < shadedSlices;
    return { d, pepX, pepY, isFilled, i };
  });

  return (
    <svg width={size} height={size} viewBox="0 0 84 84" aria-hidden="true">
      <circle cx={cx} cy={cy} r={r + 4} fill="#b45309" opacity="0.35" />
      {slices.map((s) => (
        <g key={s.i}>
          <path
            d={s.d}
            fill={s.isFilled ? '#facc15' : 'rgba(255,255,255,0.08)'}
            stroke={s.isFilled ? '#b45309' : 'rgba(255,255,255,0.28)'}
            strokeWidth="2"
          />
          {s.isFilled && (
            <circle cx={s.pepX} cy={s.pepY} r="4" fill="#ef4444" stroke="#991b1b" strokeWidth="1" />
          )}
        </g>
      ))}
    </svg>
  );
}

export function ChocolateBarSvg({ total = 10, shaded = 5, size = 84 }) {
  return (
    <svg width={size} height={size * 0.65} viewBox="0 0 110 70" aria-hidden="true">
      <rect x="4" y="6" width="102" height="58" rx="8" fill="#1e1044" stroke="rgba(255,255,255,0.3)" strokeWidth="2" />
      {Array.from({ length: total }, (_, i) => {
        const col = i % 5;
        const row = Math.floor(i / 5);
        const x = 10 + col * 19;
        const y = 12 + row * 25;
        const isFilled = i < shaded;
        return (
          <rect
            key={i}
            x={x}
            y={y}
            width="16"
            height="21"
            rx="3"
            fill={isFilled ? '#d97706' : 'rgba(255,255,255,0.08)'}
            stroke={isFilled ? '#fde047' : 'rgba(255,255,255,0.2)'}
            strokeWidth="1.4"
          />
        );
      })}
    </svg>
  );
}

export function FairProductSvg({ id, size = 64 }) {
  if (id === 'rocket') {
    return (
      <svg width={size} height={size} viewBox="0 0 72 72" aria-hidden="true">
        <circle cx="36" cy="36" r="32" fill="rgba(56,189,248,0.14)" stroke="rgba(56,189,248,0.35)" strokeWidth="1.5" />
        {/* Flame */}
        <path d="M31 53 L36 65 L41 53 Z" fill="#fb923c" />
        <path d="M33 53 L36 60 L39 53 Z" fill="#fef08a" />
        {/* Fins */}
        <path d="M26 39 L17 51 L26 49 Z" fill="#ef4444" />
        <path d="M46 39 L55 51 L46 49 Z" fill="#ef4444" />
        {/* Body */}
        <path d="M36 10 C45 19, 47 35, 45 52 L27 52 C25 35, 27 19, 36 10 Z" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
        {/* Nose */}
        <path d="M36 10 C40 15, 42 19, 43 23 L29 23 C30 19, 32 15, 36 10 Z" fill="#ef4444" />
        {/* Window */}
        <circle cx="36" cy="33" r="6" fill="#38bdf8" stroke="#1e293b" strokeWidth="2" />
        <circle cx="34.5" cy="31.5" r="1.8" fill="#ffffff" />
      </svg>
    );
  }
  if (id === 'artkit') {
    return (
      <svg width={size} height={size} viewBox="0 0 72 72" aria-hidden="true">
        <circle cx="36" cy="36" r="32" fill="rgba(244,114,182,0.14)" stroke="rgba(244,114,182,0.35)" strokeWidth="1.5" />
        {/* Box */}
        <rect x="14" y="24" width="44" height="32" rx="5" fill="#fbbf24" stroke="#f59e0b" strokeWidth="2" />
        <rect x="18" y="28" width="36" height="24" rx="3" fill="#fef3c7" />
        {/* Paint Palette */}
        <ellipse cx="32" cy="40" rx="10" ry="7.5" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.4" />
        <circle cx="27" cy="38" r="2.2" fill="#ef4444" />
        <circle cx="32" cy="36" r="2.2" fill="#38bdf8" />
        <circle cx="37" cy="39" r="2.2" fill="#4ade80" />
        <circle cx="30" cy="43" r="2.2" fill="#a855f7" />
        {/* Brush & Pencils */}
        <rect x="44" y="15" width="4" height="24" rx="1.5" fill="#ec4899" transform="rotate(14 44 15)" />
        <rect x="22" y="13" width="4" height="20" rx="1.5" fill="#38bdf8" transform="rotate(-12 22 13)" />
      </svg>
    );
  }
  // backpack
  return (
    <svg width={size} height={size} viewBox="0 0 72 72" aria-hidden="true">
      <circle cx="36" cy="36" r="32" fill="rgba(74,222,128,0.14)" stroke="rgba(74,222,128,0.35)" strokeWidth="1.5" />
      {/* Handle */}
      <path d="M29 18 C29 11, 43 11, 43 18" fill="none" stroke="#facc15" strokeWidth="3.5" strokeLinecap="round" />
      {/* Main pack */}
      <rect x="20" y="18" width="32" height="38" rx="10" fill="#3b82f6" stroke="#93c5fd" strokeWidth="2" />
      {/* Top flap */}
      <path d="M20 28 C20 18, 52 18, 52 28 L52 33 L20 33 Z" fill="#2563eb" />
      {/* Front pocket */}
      <rect x="24" y="38" width="24" height="14" rx="4" fill="#1d4ed8" stroke="#60a5fa" strokeWidth="1.5" />
      {/* Star patch */}
      <path d="M36 22 L37.5 25.2 L41 25.7 L38.5 28.2 L39 31.6 L36 30 L33 31.6 L33.5 28.2 L31 25.7 L34.5 25.2 Z" fill="#facc15" />
    </svg>
  );
}
