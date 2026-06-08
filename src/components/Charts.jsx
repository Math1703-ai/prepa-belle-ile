// Petits graphes SVG, sans dépendance.

export function BarChart({ data, unit = '', color = 'var(--accent)' }) {
  const W = 340
  const H = 150
  const padB = 22
  const padT = 14
  const max = Math.max(1, ...data.map((d) => d.value))
  const bw = W / data.length
  return (
    <div className="chart">
      <svg viewBox={`0 0 ${W} ${H}`} role="img">
        {data.map((d, i) => {
          const h = (d.value / max) * (H - padB - padT)
          const x = i * bw + bw * 0.18
          const w = bw * 0.64
          const y = H - padB - h
          return (
            <g key={i}>
              {d.value > 0 && (
                <text x={x + w / 2} y={y - 4} textAnchor="middle" fontSize="9" fill="var(--muted)" fontWeight="700">
                  {d.value}
                </text>
              )}
              <rect x={x} y={y} width={w} height={Math.max(h, 1)} rx="3" fill={d.value > 0 ? color : 'var(--bg-4)'} />
              <text x={x + w / 2} y={H - 7} textAnchor="middle" fontSize="9" fill="var(--faint)" fontWeight="700">
                {d.label}
              </text>
            </g>
          )
        })}
      </svg>
      {unit && <div className="chart-sub" style={{ margin: '4px 0 0' }}>{unit}</div>}
    </div>
  )
}

export function LineChart({ data: raw, unit = '' }) {
  const W = 340
  const H = 150
  const padB = 22
  const padT = 14
  const padX = 14
  const data = (raw || []).filter((d) => isFinite(d.value))
  if (data.length < 2) {
    return <div className="chart-sub">Logge au moins 2 mesures pour voir la courbe.</div>
  }
  const vals = data.map((d) => d.value)
  const min = Math.min(...vals)
  const max = Math.max(...vals)
  const span = max - min || 1
  const x = (i) => padX + (i / (data.length - 1)) * (W - 2 * padX)
  const y = (v) => padT + (1 - (v - min) / span) * (H - padB - padT)
  const path = data.map((d, i) => `${i === 0 ? 'M' : 'L'} ${x(i).toFixed(1)} ${y(d.value).toFixed(1)}`).join(' ')
  const area = `${path} L ${x(data.length - 1).toFixed(1)} ${H - padB} L ${x(0).toFixed(1)} ${H - padB} Z`
  return (
    <div className="chart">
      <svg viewBox={`0 0 ${W} ${H}`} role="img">
        <defs>
          <linearGradient id="lg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.28" />
            <stop offset="100%" stopColor="var(--accent)" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d={area} fill="url(#lg)" />
        <path d={path} fill="none" stroke="var(--accent)" strokeWidth="2.4" strokeLinejoin="round" strokeLinecap="round" />
        {data.map((d, i) => (
          <g key={i}>
            <circle cx={x(i)} cy={y(d.value)} r="3" fill="var(--accent)" />
            {(i === 0 || i === data.length - 1) && (
              <text x={x(i)} y={y(d.value) - 7} textAnchor="middle" fontSize="9" fill="var(--muted)" fontWeight="700">{d.value}</text>
            )}
            <text x={x(i)} y={H - 7} textAnchor="middle" fontSize="8.5" fill="var(--faint)">{d.label}</text>
          </g>
        ))}
      </svg>
      {unit && <div className="chart-sub" style={{ margin: '4px 0 0' }}>{unit}</div>}
    </div>
  )
}
