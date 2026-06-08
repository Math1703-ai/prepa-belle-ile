import { useState } from 'react'
import { types } from '../data/program.js'
import { slotKey } from '../utils.js'
import { useLocalStorage } from '../hooks/useLocalStorage.js'
import SessionBlock from './SessionBlock.jsx'

const ZONES = ['Rien', 'Péroniers', 'Genou', 'Hanches', 'Mollets', 'Bas du dos', 'Pieds / ampoules', 'Autre']

function Wellness({ weekNum, day }) {
  const [w, setW] = useLocalStorage(`well:${weekNum}:${day}`, { sleep: '', form: 0, zone: '', pain: 0 })
  const [note, setNote] = useLocalStorage(`note:${weekNum}:${day}`, '')
  const set = (patch) => setW((v) => ({ ...v, ...patch }))
  return (
    <div className="wellness">
      <label className="field sleep">
        <span>😴 Sommeil</span>
        <input type="text" inputMode="decimal" value={w.sleep} onChange={(e) => set({ sleep: e.target.value })} placeholder="h" />
      </label>
      <div className="field form">
        <span>⚡ Forme du jour</span>
        <div className="form-row">
          {[1, 2, 3, 4, 5].map((n) => (
            <button key={n} type="button" className={`form-dot ${w.form >= n ? 'on' : ''}`} onClick={() => set({ form: w.form === n ? 0 : n })}>
              {n}
            </button>
          ))}
        </div>
      </div>

      <div className="field niggle">
        <span>🩹 Bobo / douleur</span>
        <div className="niggle-row">
          <select value={w.zone || ''} onChange={(e) => set({ zone: e.target.value })}>
            <option value="">—</option>
            {ZONES.map((z) => <option key={z} value={z}>{z}</option>)}
          </select>
          {w.zone && w.zone !== 'Rien' && (
            <div className="form-row">
              {[1, 2, 3, 4, 5].map((n) => (
                <button key={n} type="button" className={`form-dot ${w.pain >= n ? 'on' : ''}`} onClick={() => set({ pain: w.pain === n ? 0 : n })}>
                  {n}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      <label className="field full">
        <span>📝 Note du jour</span>
        <textarea rows={2} value={note} onChange={(e) => setNote(e.target.value)} placeholder="Comment tu te sens, météo, contexte…" />
      </label>
    </div>
  )
}

export default function DayCard({ day, weekNum, done, setDone, today }) {
  const sessions = [
    day.main && { slot: 'main', session: day.main },
    day.comp && { slot: 'comp', session: day.comp },
  ].filter(Boolean)

  const trackable = sessions.filter((s) => s.session.kind !== 'rest')
  const doneCount = trackable.filter((s) => done[slotKey(weekNum, day.day, s.slot)]).length
  const allDone = trackable.length > 0 && doneCount === trackable.length

  const [open, setOpen] = useState(today)

  return (
    <article className={`card day-card ${today ? 'is-today' : ''} ${allDone ? 'all-done' : ''}`}>
      <button className="day-head" onClick={() => setOpen((o) => !o)} aria-expanded={open}>
        <span className="day-badge">{day.day}</span>
        <span className="day-head-text">
          <span className="day-date">
            {day.label}
            {today && <span className="today-chip">aujourd’hui</span>}
          </span>
          <span className="day-chips">
            {sessions.map((s, i) => (
              <span key={i} className="mini-chip" style={{ color: types[s.session.type].color }}>
                {types[s.session.type].emoji}
              </span>
            ))}
            {trackable.length > 0 && (
              <span className="day-count">{doneCount}/{trackable.length}</span>
            )}
          </span>
        </span>
        <span className="chev" data-open={open}>▾</span>
      </button>

      {open && (
        <div className="day-body">
          {day.note && <div className="day-note">⚠️ {day.note}</div>}
          {sessions.map((s) => (
            <SessionBlock
              key={s.slot}
              session={s.session}
              weekNum={weekNum}
              day={day.day}
              slot={s.slot}
              done={done}
              setDone={setDone}
            />
          ))}
          {trackable.length > 0 && <Wellness weekNum={weekNum} day={day.day} />}
        </div>
      )}
    </article>
  )
}
