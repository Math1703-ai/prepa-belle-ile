import { useState } from 'react'
import { meta, raceDay } from '../data/program.js'
import { stats, segments, logistique, tips, sources } from '../data/belleile.js'
import { daysToRace } from '../utils.js'
import { useLocalStorage } from '../hooks/useLocalStorage.js'
import IslandMap from './IslandMap.jsx'

const LOGI = [
  { k: 'ferry', icon: '⛴️', label: 'Ferry & accès' },
  { k: 'eau', icon: '💧', label: 'Eau & ravitaillement' },
  { k: 'dangers', icon: '⚠️', label: 'Dangers & sécurité' },
  { k: 'balisage', icon: '🧭', label: 'Balisage & orientation' },
  { k: 'marees', icon: '🌊', label: 'Marées' },
  { k: 'saison', icon: '📅', label: 'Saison & météo' },
  { k: 'hebergement', icon: '🛏️', label: 'Hébergement' },
]

const GEAR = [
  'Sac trail + poche à eau (1,5-2 L)',
  'Ravito : ~200-250 kcal/h (gels, barres, ce que tu as testé en S5-S6)',
  'Bâtons avec embouts caoutchouc (pointes interdites)',
  'Veste coupe-vent / imper',
  'Casquette + crème solaire + lunettes',
  'Trace GPS du GR340 sur la montre / téléphone',
  'Téléphone chargé + batterie externe',
  'Pansements anti-ampoules + petite trousse',
  'Cash (commerces des villages) + billet de ferry',
  'Frontale (si départ avant le lever du jour)',
]

function LogiRow({ item }) {
  const [open, setOpen] = useState(false)
  return (
    <div className="card" style={{ overflow: 'hidden' }}>
      <button className="cadre-head" onClick={() => setOpen((o) => !o)}>
        <span>{item.icon} {item.label}</span>
        <span className="chev" data-open={open}>▾</span>
      </button>
      {open && <p style={{ margin: 0, padding: '0 16px 14px', fontSize: 13 }}>{logistique[item.k]}</p>}
    </div>
  )
}

export default function IleTab() {
  const j = daysToRace(meta.raceDate)
  const [gear, setGear] = useLocalStorage('belleile:gear', {})
  const [showSrc, setShowSrc] = useState(false)

  return (
    <div className="iletab tabview">
      <div className="race-hero">
        <div className="race-eyebrow">🏝️ {meta.raceLabel}</div>
        <div className="race-count">{j > 0 ? `J-${j}` : j === 0 ? 'JOUR J 🚀' : 'Fini 🏆'}</div>
        <div className="race-obj">GR340 · Tour de Belle-Île</div>
      </div>

      <div className="card island-stats" style={{ marginTop: 12 }}>
        <div className="island-stat"><div className="v">{stats.distance}</div><div className="l">distance</div></div>
        <div className="island-stat"><div className="v">{stats.dplus}</div><div className="l">dénivelé +</div></div>
        <div className="island-stat"><div className="v">{stats.duree}</div><div className="l">durée estimée</div></div>
      </div>

      <div className="card info-box warn" style={{ marginTop: 12 }}>
        <h3>📐 Le vrai dénivelé</h3>
        <p style={{ margin: 0, fontSize: 12.5 }}>{stats.dplusNote}</p>
      </div>

      <h3 className="block-title">🗺️ La carte du tour</h3>
      <IslandMap />

      <h3 className="block-title">🧗 Le parcours en 4 segments</h3>
      <div className="card">
        {segments.map((s) => (
          <div key={s.num} className="seg">
            <span className="seg-num">{s.num}</span>
            <div className="seg-main">
              <div className="seg-name">{s.nom}</div>
              <div className="seg-detail">{s.note}</div>
            </div>
            <div className="seg-stat"><b>{s.km}</b><span className="dplus">+{s.dplus.replace('~', '').replace(' m', '')} m</span></div>
          </div>
        ))}
      </div>

      <div className="card info-box" style={{ marginTop: 12 }}>
        <h3>🎯 La stratégie</h3>
        <p style={{ margin: 0, fontSize: 13 }}><b>Sens :</b> {stats.sens}</p>
        <p style={{ margin: '8px 0 0', fontSize: 13 }}><b>Terrain :</b> {stats.terrain}</p>
      </div>

      <h3 className="block-title">🎒 Check-list matériel</h3>
      <div className="card info-box">
        {GEAR.map((g) => (
          <label key={g} className="check" style={{ display: 'flex', gap: 10, alignItems: 'center', padding: '8px 0', borderTop: '1px solid var(--border)', cursor: 'pointer' }}>
            <input type="checkbox" style={{ display: 'none' }} checked={!!gear[g]} onChange={(e) => setGear((d) => ({ ...d, [g]: e.target.checked }))} />
            <span className="sess-check" style={gear[g] ? { background: 'var(--good)', borderColor: 'var(--good)', color: '#04221a' } : undefined}>{gear[g] && '✓'}</span>
            <span style={{ fontSize: 13.5, textDecoration: gear[g] ? 'line-through' : 'none', color: gear[g] ? 'var(--muted)' : 'var(--text)' }}>{g}</span>
          </label>
        ))}
      </div>

      <h3 className="block-title">🚀 Le jour J — rappels</h3>
      <div className="card info-box accent">
        <ul style={{ margin: 0, paddingLeft: 20 }}>
          {raceDay.map((r, i) => <li key={i} style={{ fontSize: 13.5, marginBottom: 8 }}>{r}</li>)}
        </ul>
      </div>

      <h3 className="block-title">🧭 Conseils spécifiques Belle-Île</h3>
      <div className="card info-box">
        <ul className="tiplist">{tips.map((t, i) => <li key={i}>{t}</li>)}</ul>
      </div>

      <h3 className="block-title">🛟 Logistique pratique</h3>
      <div className="stack">{LOGI.map((it) => <LogiRow key={it.k} item={it} />)}</div>

      <div className="card" style={{ overflow: 'hidden', marginTop: 14 }}>
        <button className="cadre-head" onClick={() => setShowSrc((s) => !s)}>
          <span>📚 Sources (recherche vérifiée)</span>
          <span className="chev" data-open={showSrc}>▾</span>
        </button>
        {showSrc && (
          <ul style={{ margin: 0, padding: '0 16px 14px 32px' }}>
            {sources.map((s, i) => (
              <li key={i} style={{ fontSize: 12, marginBottom: 7 }}>
                <a href={s.url} target="_blank" rel="noreferrer" style={{ color: 'var(--accent)' }}>{s.title} ↗</a>
              </li>
            ))}
          </ul>
        )}
      </div>

      <p className="footer-sub center" style={{ marginTop: 18 }}>Finir &gt; performer. Zéro chrono. 🌊</p>
    </div>
  )
}
