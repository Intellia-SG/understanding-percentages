// src/components/FractionPercentBond.jsx
// Fraction↔Percent bond diagram with non-overlapping labels.

export default function FractionPercentBond({
  numerator,
  denominator,
  percent,
  missing = 'none',
  animated = false,
}) {
  const isMissing = (slot) => missing === slot;
  const display = (val, slot) => (isMissing(slot) ? '?' : slot === 'percent' ? `${val}%` : val);
  const fillFor = (slot) => (isMissing(slot) ? '#FEF08A' : slot === 'percent' ? '#38BDF8' : '#FB923C');
  const strokeFor = (slot) => (isMissing(slot) ? '#EAB308' : slot === 'percent' ? '#0284C7' : '#EA580C');
  const dashFor = (slot) => (isMissing(slot) ? '6 4' : 'none');

  return (
    <svg
      viewBox="0 0 280 245"
      className={`estimation-diagram${animated ? ' animated' : ''}`}
      role="img"
      aria-label={`Fraction to percent bond: ${numerator} over ${denominator} equals ${percent} percent`}
    >
      {/* Branch lines */}
      <line x1="140" y1="92" x2="75"  y2="152" stroke="#A78BFA" strokeWidth="3.5" strokeLinecap="round" />
      <line x1="140" y1="92" x2="205" y2="152" stroke="#A78BFA" strokeWidth="3.5" strokeLinecap="round" />

      {/* Percent label cleanly ABOVE circle */}
      <text x="140" y="16" textAnchor="middle" className="diagram-label">Percent</text>
      <circle
        cx="140"
        cy="64"
        r="38"
        fill={fillFor('percent')}
        stroke={strokeFor('percent')}
        strokeWidth="3"
        strokeDasharray={dashFor('percent')}
      />
      <text x="140" y="71" textAnchor="middle" className="diagram-num">
        {display(percent, 'percent')}
      </text>

      {/* Numerator — bottom-left */}
      <circle
        cx="75"
        cy="182"
        r="34"
        fill={fillFor('numerator')}
        stroke={strokeFor('numerator')}
        strokeWidth="3"
        strokeDasharray={dashFor('numerator')}
      />
      <text x="75" y="189" textAnchor="middle" className="diagram-num">
        {display(numerator, 'numerator')}
      </text>
      <text x="75" y="234" textAnchor="middle" className="diagram-label">Numerator</text>

      {/* Denominator — bottom-right */}
      <circle
        cx="205"
        cy="182"
        r="34"
        fill={fillFor('denominator')}
        stroke={strokeFor('denominator')}
        strokeWidth="3"
        strokeDasharray={dashFor('denominator')}
      />
      <text x="205" y="189" textAnchor="middle" className="diagram-num">
        {display(denominator, 'denominator')}
      </text>
      <text x="205" y="234" textAnchor="middle" className="diagram-label">Denominator</text>
    </svg>
  );
}
