export function BreathGuide({
  label,
  count,
  scale,
  durationMs,
  progress,
}: {
  label: string
  count: string
  scale: number
  durationMs: number
  progress: number // 0..1
}) {
  const R = 108
  const C = 2 * Math.PI * R
  return (
    <div className="breath-stage">
      <svg className="progress-ring" viewBox="0 0 240 240" width="288" height="288">
        <circle className="track" cx="120" cy="120" r={R} />
        <circle
          className="fill"
          cx="120"
          cy="120"
          r={R}
          strokeDasharray={C}
          strokeDashoffset={C * (1 - progress)}
        />
      </svg>
      <div
        className="breath-orb"
        style={{ transform: `scale(${scale})`, transitionDuration: `${durationMs}ms` }}
      />
      <div className="breath-orb-label">
        <div>
          <div className="phase">{label}</div>
          <div className="count">{count}</div>
        </div>
      </div>
    </div>
  )
}
