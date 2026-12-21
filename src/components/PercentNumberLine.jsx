// src/components/PercentNumberLine.jsx
// Shows a percent value rounding between two benchmark endpoints on a number line.
// Midpoints (value - lower === upper - value) round UP to match Math.round().

export default function PercentNumberLine({
  value,
  lower,
  upper,
  compact = false,
  showValue = true,
}) {
  const range = upper - lower || 1;
  const fraction = Math.min(1, Math.max(0, (value - lower) / range));
  const dotX = 24 + fraction * 232;
  // Strictly less-than so exact midpoint (e.g. 15% between 10% and 20%) rounds UP to match Math.round
  const roundsToLower = value - lower < upper - value;

  return (
    <svg
      viewBox="0 0 280 116"
      className={`number-line-diagram${compact ? ' compact' : ''}`}
      role="img"
      aria-label={`Number line from ${lower} percent to ${upper} percent${showValue ? `, marking ${value} percent` : ''}`}
    >
      {/* Baseline */}
      <line x1="24" y1="60" x2="256" y2="60" stroke="#A78BFA" strokeWidth="3" strokeLinecap="round" />

      {/* Midpoint tick */}
      <line x1="140" y1="52" x2="140" y2="68" stroke="rgba(255,255,255,0.4)" strokeWidth="2" strokeDasharray="3 3" />

      {/* Lower endpoint */}
      <circle
        cx="24"
        cy="60"
        r={showValue && roundsToLower ? 10 : 7}
        fill={showValue && roundsToLower ? '#4ade80' : '#fb923c'}
        stroke="#fff"
        strokeWidth="2"
      />
      <text x="24" y="96" textAnchor="middle" className="numline-endpoint">{lower}%</text>

      {/* Upper endpoint */}
      <circle
        cx="256"
        cy="60"
        r={showValue && !roundsToLower ? 10 : 7}
        fill={showValue && !roundsToLower ? '#4ade80' : '#fb923c'}
        stroke="#fff"
        strokeWidth="2"
      />
      <text x="256" y="96" textAnchor="middle" className="numline-endpoint">{upper}%</text>

      {/* Value marker */}
      {showValue && (
        <>
          <line
            x1={dotX}
            y1="60"
            x2={roundsToLower ? 24 : 256}
            y2="60"
            stroke="#fde047"
            strokeWidth="3"
            opacity="0.85"
          />
          <circle cx={dotX} cy="60" r="8.5" fill="#fde047" stroke="#ca8a04" strokeWidth="2" />
          <text x={dotX} y="30" textAnchor="middle" className="numline-value">{value}%</text>
        </>
      )}
    </svg>
  );
}
