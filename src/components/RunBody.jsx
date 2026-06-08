import { useLocalStorage } from '../hooks/useLocalStorage.js'
import { runGuide } from '../data/program.js'
import { defaultProfile, paceZones, fmtPace } from '../profile.js'

const FEELINGS = [
  { v: 1, emoji: '😣', label: 'Très dur' },
  { v: 2, emoji: '😕', label: 'Dur' },
  { v: 3, emoji: '😐', label: 'Correct' },
  { v: 4, emoji: '🙂', label: 'Bien' },
  { v: 5, emoji: '🤩', label: 'Au top' },
]

export default function RunBody({ session, weekNum, day }) {
  const [log, setLog] = useLocalStorage(`run:${weekNum}:${day}`, { km: '', time: '', feel: 0, note: '' })
  const [profile] = useLocalStorage('belleile:profile', defaultProfile)
  const set = (patch) => setLog((l) => ({ ...l, ...patch }))

  const guide = runGuide[session.type] || runGuide.run
  const zones = paceZones(profile.tenK)
  let paceLabel = null
  if (zones && guide.paceKind === 'easy') paceLabel = `${fmtPace(zones.easyLow)}–${fmtPace(zones.easyHigh)} /km`
  if (zones && guide.paceKind === 'long') paceLabel = `${fmtPace(zones.longLow)}–${fmtPace(zones.longHigh)} /km`

  return (
    <div className="run-body">
      <div className="pace-hint">
        <span className="pace-tag">⚡ Intensité <b>{guide.rpe}</b></span>
        <span className="pace-tag">🎯 {guide.zone}</span>
        {paceLabel && <span className="pace-tag">🏃 Allure easy <b>{paceLabel}</b></span>}
      </div>

      <div className="run-phases">
        {guide.echauffement && (
          <div className="run-phase">
            <span className="rp-label">Échauffement</span>
            <span>{guide.echauffement}</span>
          </div>
        )}
        <div className="run-phase corps">
          <span className="rp-label">Séance</span>
          <span>{session.detail}</span>
        </div>
        {guide.retour && (
          <div className="run-phase">
            <span className="rp-label">Retour calme</span>
            <span>{guide.retour}</span>
          </div>
        )}
      </div>

      <div className="run-fields">
        <label className="field">
          <span>Distance</span>
          <input type="text" inputMode="decimal" value={log.km} onChange={(e) => set({ km: e.target.value })} placeholder="km" />
        </label>
        <label className="field">
          <span>Durée</span>
          <input type="text" value={log.time} onChange={(e) => set({ time: e.target.value })} placeholder="ex : 1h32" />
        </label>
      </div>

      <div className="feel">
        <span className="feel-label">Ressenti</span>
        <div className="feel-row">
          {FEELINGS.map((f) => (
            <button
              key={f.v} type="button"
              className={`feel-btn ${log.feel === f.v ? 'on' : ''}`}
              onClick={() => set({ feel: log.feel === f.v ? 0 : f.v })}
              title={f.label}
            >
              {f.emoji}
            </button>
          ))}
        </div>
      </div>

      <label className="field full">
        <span>Note</span>
        <textarea rows={2} value={log.note} onChange={(e) => set({ note: e.target.value })} placeholder="Sensations, météo, ravito testé, douleurs…" />
      </label>
    </div>
  )
}
