import { useState } from 'react'
import { workouts, types } from '../data/program.js'
import { peroneens, mobilite } from '../data/prevention.js'
import { currentWeekNum, peroneensPhase } from '../utils.js'

const ORDER = ['jambes1', 'jambes2', 'push', 'pull', 'epaules']

function WorkoutCard({ id }) {
  const w = workouts[id]
  const t = types[w.type]
  const [open, setOpen] = useState(false)
  return (
    <div className="card ref-card" style={{ '--c': t.color }}>
      <button className="ref-head" onClick={() => setOpen((o) => !o)}>
        <span className="sess-emoji">{t.emoji}</span>
        <div className="ref-head-text"><strong>{w.name}</strong><span className="ref-sub">{w.sub}</span></div>
        <span className="chev" data-open={open}>▾</span>
      </button>
      {open && (
        <>
          <table className="ref-table">
            <tbody>
              {w.exercises.map((exo, i) => (
                <tr key={i}>
                  <td>{exo.name}{exo.note && <span className="ref-exo-note">{exo.note}</span>}</td>
                  <td className="ref-scheme">{exo.scheme}</td>
                </tr>
              ))}
            </tbody>
          </table>
          {(w.warmup || w.extra) && (
            <div className="ref-extra">
              {w.warmup && <p style={{ margin: '0 0 6px' }}><b>Échauffement :</b> {w.warmup}</p>}
              {w.extra && <p style={{ margin: 0 }}>{w.extra}</p>}
            </div>
          )}
        </>
      )}
    </div>
  )
}

function ExoItem({ e }) {
  return (
    <div className="exo-item">
      <div className="exo-item-head">
        <span className="exo-item-name">{e.nom}</span>
        <span className="exo-item-dose">{e.dose}</span>
      </div>
      <div className="exo-item-cue">{e.cue}</div>
    </div>
  )
}

export default function SeancesTab() {
  const phaseIdx = peroneensPhase(currentWeekNum())
  const [mobOpen, setMobOpen] = useState('chevilles')

  return (
    <div className="seancestab tabview">
      <p className="section-hint">Le détail de toutes tes séances. Le suivi des charges se fait dans l’onglet <strong>Semaine</strong> sur la séance du jour.</p>

      <h3 className="block-title">🏋️ Muscu</h3>
      <div className="stack">
        {ORDER.map((id) => <WorkoutCard key={id} id={id} />)}
      </div>

      <div className="card info-box" style={{ marginTop: 16 }}>
        <h3>📈 Double progression</h3>
        <ol>
          <li>Choisis un poids + une fourchette de reps (ex : 8-12).</li>
          <li>Quand tu atteins le haut sur toutes les séries → tu montes le poids, tu retombes en bas.</li>
          <li>Note tes charges à chaque séance (l’appli te rappelle la fois d’avant).</li>
          <li>Gros lifts = maintien sur ce bloc. <strong>Épaules = ta vraie progression.</strong></li>
        </ol>
      </div>

      {/* ── Prévention péroniers ── */}
      <h3 className="block-title">🩹 Prévention péroniers <span className="muted" style={{ fontSize: 12, fontWeight: 600 }}>(ton kiné)</span></h3>
      <div className="card info-box warn">
        <p style={{ margin: '0 0 8px', fontSize: 13 }}>{peroneens.intro}</p>
        <p style={{ margin: '0 0 6px', fontSize: 12.5 }}><b>Fréquence :</b> {peroneens.frequence}</p>
        <p style={{ margin: 0, fontSize: 12.5 }}><b>Astuce :</b> {peroneens.astuce}</p>
      </div>

      <div className="stack" style={{ marginTop: 12 }}>
        {peroneens.phases.map((ph, i) => (
          <div key={i} className="card phase-block" style={i === phaseIdx ? { borderColor: 'var(--amber)', boxShadow: '0 0 0 1px var(--amber)' } : undefined}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
              <span className="phase-tag">{ph.titre}</span>
              {i === phaseIdx && <span className="now-badge" style={{ background: 'var(--amber)', color: '#2a1a02' }}>à faire maintenant</span>}
            </div>
            <p className="phase-obj">{ph.objectif}</p>
            <div className="exo-list">
              {ph.exos.map((e, j) => <ExoItem key={j} e={e} />)}
            </div>
          </div>
        ))}
      </div>

      <div className="card info-box warn" style={{ marginTop: 12 }}>
        <h3>⚠️ Signaux d’alerte</h3>
        <ul>{peroneens.alertes.map((a, i) => <li key={i}>{a}</li>)}</ul>
      </div>

      {/* ── Mobilité ── */}
      <h3 className="block-title">🧘 Mobilité</h3>
      <div className="card info-box">
        <p style={{ margin: 0, fontSize: 13 }}>{mobilite.intro}</p>
      </div>
      <div className="settings-row" style={{ marginTop: 12 }}>
        <button className={`btn ${mobOpen === 'chevilles' ? 'primary' : ''}`} onClick={() => setMobOpen('chevilles')}>🦶 Chevilles</button>
        <button className={`btn ${mobOpen === 'hanches' ? 'primary' : ''}`} onClick={() => setMobOpen('hanches')}>🦵 Hanches</button>
      </div>
      <div className="exo-list" style={{ marginTop: 12 }}>
        {(mobOpen === 'chevilles' ? mobilite.chevilles : mobilite.hanches).map((e, i) => <ExoItem key={i} e={e} />)}
      </div>

      <p className="footer-sub center" style={{ marginTop: 18 }}>Protocole basé sur des sources kiné/physio. Montre-le à ton kiné pour l’ajuster à ton cas.</p>
    </div>
  )
}
