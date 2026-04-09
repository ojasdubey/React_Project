export function ScoreBadge({ percentage, tier, label }) {
  return (
    <div className={`score-badge score-badge--${tier}`} role="status">
      <span className="score-badge__percent">{percentage}%</span>
      <span className="score-badge__label">{label}</span>
    </div>
  );
}
