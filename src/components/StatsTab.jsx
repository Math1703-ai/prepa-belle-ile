import { weeks } from '../data/program.js'
import { weekProgress, globalProgress, totalKm, weeklyKmSeries, sleepAvg } from '../utils.js'
import { BarChart, LineChart } from './Charts.jsx'

function readWeights() {
  try {
    return JSON.parse(localStorage.getItem('belleile:weights') || '[]')
  } catch {
    return []
  }
}

function readNiggles() {
  const out = []
  for (let i = 0; i < localStorage.length; i++) {
    const k = localStorage.key(i)
    if (k && k.startsWith('well:')) {
      try {
        const v = JSON.parse(localStorage.getItem(k))
        if (v.zone && v.zone !== 'Rien' && v.pain > 0) {
          const [, wn, day] = k.split(':')
          out.push({ wn: +wn, day, zone: v.zone, pain: v.pain })
        }
      } catch { /* ignore */ }
    }
  }
  return out.sort((a, b) => b.wn - a.wn).slice(0, 8)
}

export default function StatsTab({ done, setSelected, setTab }) {
  const g = globalProgress(done)
  const pct = g.total ? Math.round((g.completed / g.total) * 100) : 0
  const km = totalKm()
  const sleep = sleepAvg()
  const kmSeries = weeklyKmSeries().map((s) => ({ label: `S${s.num}`, value: s.km }))
  const weights = readWeights()
  const weightData = weights
    .filter((w) => isFinite(parseFloat(w.kg)))
    .map((w) => ({ label: (w.date || '').slice(5), value: parseFloat(w.kg) }))
  const niggles = readNiggles()

  const goWeek = (num) => { setSelected(num); setTab('semaine') }

  return (
    <div className="statstab tabview">
      <div className="stats-grid">
        <div className="card stat"><div className="stat-big">{pct}%</div><div className="stat-label">du plan complété</div></div>
        <div className="card stat"><div className="stat-big">{g.completed}</div><div className="stat-label">séances faites</div></div>
        <div className="card stat"><div className="stat-big">{km}</div><div className="stat-label">km courus (loggés)</div></div>
        <div className="card stat"><div className="stat-big">{sleep || '—'}</div><div className="stat-label">sommeil moyen (h)</div></div>
      </div>

      <div className="card chart-card" style={{ marginTop: 12 }}>
        <h3 className="chart-title">📈 Volume de course par semaine</h3>
        <p className="chart-sub">Total des km que tu loggues, semaine par semaine.</p>
        <BarChart data={kmSeries} unit="km réalisés" />
      </div>

      <div className="card chart-card" style={{ marginTop: 12 }}>
        <h3 className="chart-title">⚖️ Poids</h3>
        <p className="chart-sub">Ajoute tes pesées dans l’onglet Profil.</p>
        <LineChart data={weightData} unit="kg" />
      </div>

      <h3 className="block-title">📅 Semaine par semaine</h3>
      <div className="week-list">
        {weeks.map((w) => {
          const p = weekProgress(w, done)
          const wp = p.total ? Math.round((p.completed / p.total) * 100) : 0
          return (
            <button key={w.num} className="card week-row" onClick={() => goWeek(w.num)}>
              <span className="week-row-num">{w.emoji}<br />S{w.num}</span>
              <div className="week-row-main">
                <div className="week-row-top"><strong>{w.label}</strong><span className="muted">{p.completed}/{p.total}</span></div>
                <div className="week-bar small"><div className="week-bar-fill" style={{ width: `${wp}%` }} /></div>
                <span className="week-row-dates">{w.dates} · {w.volume}</span>
              </div>
              <span className="chev">›</span>
            </button>
          )
        })}
      </div>

      <h3 className="block-title">🩹 Suivi des bobos</h3>
      <div className="card info-box">
        {niggles.length === 0 ? (
          <p className="muted" style={{ margin: 0, fontSize: 13 }}>
            Aucun bobo loggé. Note tes douleurs (péroniers, genou…) dans le « ressenti du jour » de chaque jour pour suivre l’évolution avec ton kiné.
          </p>
        ) : (
          <ul style={{ margin: 0, paddingLeft: 18 }}>
            {niggles.map((n) => (
              <li key={`${n.wn}:${n.day}:${n.zone}`} style={{ fontSize: 13, marginBottom: 7 }}>
                <strong>{n.zone}</strong> — {n.pain}/5 <span className="muted">· S{n.wn} {n.day}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  )
}
