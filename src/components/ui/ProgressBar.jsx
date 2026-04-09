export function ProgressBar({ current, total, label }) {
  const pct = total > 0 ? Math.round((current / total) * 100) : 0;
  return (
    <div className="progress-bar-wrap">
      {(label || total > 0) && (
        <div className="progress-bar-meta">
          {label ? <span className="progress-bar-label">{label}</span> : null}
          {total > 0 ? (
            <span className="progress-bar-count">
              {current} / {total}
            </span>
          ) : null}
        </div>
      )}
      <div className="progress-bar-track" role="progressbar" aria-valuenow={current} aria-valuemin={1} aria-valuemax={total}>
        <div className="progress-bar-fill" style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}
