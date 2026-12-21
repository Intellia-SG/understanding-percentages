// src/components/FloatingSymbols.jsx
import React, { useMemo } from 'react';

export const FLOAT_ITEMS = [
  '%', '¼', '½', '¾', '15/20', '75%', '50%', '25%', '10%', '100%', '3/5', '60%',
  '🥫', '🧁', '✨', '🔢', '📏', '🏆', '🦉',
];

export default function FloatingSymbols({ count = 18 }) {
  const items = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => {
        const symbol = FLOAT_ITEMS[i % FLOAT_ITEMS.length];
        return {
          symbol,
          left: (i * 5.7 + 3) % 96,
          top: (i * 11.3 + 5) % 90,
          delay: (i * 1.1) % 8,
          duration: 16 + (i % 6) * 2,
          size: 1.4 + (i % 3) * 0.45,
        };
      }),
    [count]
  );

  return (
    <div className="floating-bg-container" aria-hidden="true">
      {items.map((item, idx) => (
        <span
          key={idx}
          className="floating-bg-item"
          style={{
            left: `${item.left}%`,
            top: `${item.top}%`,
            fontSize: `${item.size}rem`,
            animationDelay: `${item.delay}s`,
            animationDuration: `${item.duration}s`,
          }}
        >
          {item.symbol}
        </span>
      ))}
    </div>
  );
}
