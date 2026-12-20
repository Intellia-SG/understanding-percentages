// src/components/FloatingSymbols.jsx
import React from 'react';

export function FloatingSymbols() {
  const symbols = [
    { text: '%', top: '12%', left: '6%', size: '30px' },
    { text: '42%', top: '18%', left: '84%', size: '20px' },
    { text: '3/4 = 75%', top: '76%', left: '7%', size: '18px' },
    { text: '0.25', top: '82%', left: '85%', size: '22px' },
    { text: '100%', top: '45%', left: '92%', size: '22px' },
    { text: '🎪', top: '24%', left: '48%', size: '22px' },
    { text: '🏷️', top: '68%', left: '48%', size: '22px' },
    { text: '🦜', top: '88%', left: '32%', size: '24px' },
    { text: '⭐', top: '35%', left: '4%', size: '24px' }
  ];

  return (
    <div className="floating-bg-container pointer-events-none select-none z-0" aria-hidden="true">
      {symbols.map((s, idx) => (
        <span
          key={idx}
          className="floating-bg-item opacity-15 font-mono select-none"
          style={{
            top: s.top,
            left: s.left,
            fontSize: s.size,
            animationDelay: `${idx * 2}s`
          }}
        >
          {s.text}
        </span>
      ))}
    </div>
  );
}

export default FloatingSymbols;
