import { useState } from 'react'
import { types, workouts } from '../data/program.js'
import { slotKey } from '../utils.js'
import MuscuBody from './MuscuBody.jsx'
import RunBody from './RunBody.jsx'

export default function SessionBlock({ session, weekNum, day, slot, done, setDone }) {
  const [open, setOpen] = useState(false)
  const t = types[session.type]

  // Repos : bloc calme, pas de coche
  if (session.kind === 'rest') {
    return (
      <div className="sess rest">
        <span className="sess-emoji">{t.emoji}</span>
        <div className="sess-rest-text">
          <strong>{session.title}</strong>
          <p>{session.detail}</p>
        </div>
      </div>
    )
  }

  const key = slotKey(weekNum, day, slot)
  const isDone = !!done[key]
  const title = session.kind === 'muscu' ? workouts[session.workout].name : session.title
  const sub = session.kind === 'muscu' ? null : session.sub

  const toggleDone = (e) => {
    e.stopPropagation()
    setDone((d) => ({ ...d, [key]: !d[key] }))
  }

  return (
    <div className={`sess ${isDone ? 'done' : ''}`} style={{ '--c': t.color }}>
      <div className="sess-head" onClick={() => setOpen((o) => !o)}>
        <button className="sess-check" onClick={toggleDone} aria-label="Séance faite">
          {isDone && '✓'}
        </button>
        <span className="sess-emoji">{t.emoji}</span>
        <div className="sess-main">
          <div className="sess-tagline">
            <span className="sess-type" style={{ color: t.color }}>{t.label}</span>
            {sub && <span className="sess-sub">{sub}</span>}
            {session.note && <span className="sess-flag">{session.note}</span>}
          </div>
          <div className="sess-title">{title}</div>
        </div>
        <span className="chev" data-open={open}>▾</span>
      </div>

      {open && (
        <div className="sess-body">
          {session.kind === 'muscu' ? (
            <MuscuBody workout={session.workout} weekNum={weekNum} />
          ) : (
            <RunBody session={session} weekNum={weekNum} day={day} />
          )}
        </div>
      )}
    </div>
  )
}
