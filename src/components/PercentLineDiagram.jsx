// src/components/PercentLineDiagram.jsx
import React from 'react';

export default function PercentLineDiagram({
  lowerDisplay,
  upperDisplay,
  valueDisplay,
  position = 0.5,
  correctSide = null,
  selectedSide = null,
  confirmed = false,
  animated = false,
}) {
  const x1 = 44;
  const x2 = 256;
  const y = 108;
  // Clamp slightly inward if exact 0 or 1 so the marker dot never hides endpoint labels
  const clamped = Math.min(0.96, Math.max(0.04, position));
  const markerX = x1 + (x2 - x1) * clamped;
  const midX = (x1 + x2) / 2;
  const chipW = 70;
  const chipX = Math.min(300 - chipW - 6, Math.max(6, markerX - chipW / 2));

  const fill = (side) => {
    if (confirmed) {
      if (side === correctSide) return '#4ade80';
      if (side === selectedSide && side !== correctSide) return '#f43f5e';
      return '#60a5fa';
    }
    return side === selectedSide ? '#facc15' : '#60a5fa';
  };
  const stroke = (side) => {
    if (confirmed) {
      if (side === correctSide) return '#16a34a';
      if (side === selectedSide && side !== correctSide) return '#e11d48';
      return '#2563eb';
    }
    return side === selectedSide ? '#eab308' : '#2563eb';
  };

  return (
    <svg
      viewBox="0 0 300 154"
      className={`number-line-diagram${animated ? ' animated' : ''}`}
      role="img"
      aria-label={`Percent line from ${lowerDisplay} to ${upperDisplay}${valueDisplay ? `, marking ${valueDisplay}` : ''}`}
    >
      {valueDisplay != null && (
        <>
          <line x1={markerX} y1={46} x2={markerX} y2={y - 8} stroke="#facc15" strokeWidth="2.5" strokeDasharray="4 3" />
          <rect x={chipX} y="16" width={chipW} height="28" rx="9" fill="#facc15" />
          <text x={chipX + chipW / 2} y="35" textAnchor="middle" className="diagram-marker-num">{valueDisplay}</text>
        </>
      )}

      <line x1={x1} y1={y} x2={x2} y2={y} stroke="#a78bfa" strokeWidth="3.5" />
      <line x1={midX} y1={y - 7} x2={midX} y2={y + 7} stroke="rgba(255,255,255,0.4)" strokeWidth="2" strokeDasharray="3 3" />
      <circle cx={markerX} cy={y} r="7" fill="#facc15" stroke="#ffffff" strokeWidth="2" />

      <circle cx={x1} cy={y} r="27" fill={fill('lower')} stroke={stroke('lower')} strokeWidth="3" />
      <text x={x1} y={y + 6} textAnchor="middle" className="diagram-num">{lowerDisplay}</text>

      <circle cx={x2} cy={y} r="27" fill={fill('upper')} stroke={stroke('upper')} strokeWidth="3" />
      <text x={x2} y={y + 6} textAnchor="middle" className="diagram-num">{upperDisplay}</text>
    </svg>
  );
}
