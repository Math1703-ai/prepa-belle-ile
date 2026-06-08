import { workouts } from '../data/program.js'
import { useLocalStorage } from '../hooks/useLocalStorage.js'
import { prevExo } from '../utils.js'

function ExoRow({ exo, workout, index, weekNum }) {
  const [val, setVal] = useLocalStorage(`exo:${weekNum}:${workout}:${index}`, '')
  const prev = prevExo(workout, index, weekNum)

  return (
    <div className="exo">
      <div className="exo-head">
        <span className="exo-name">{exo.name}</span>
        <span className="exo-scheme">{exo.scheme}</span>
      </div>
      {exo.note && <div className="exo-note">{exo.note}</div>}
      <div className="exo-log">
        <input
          type="text"
          value={val}
          onChange={(e) => setVal(e.target.value)}
          placeholder="ex : 60 kg × 8, 8, 7"
          inputMode="text"
        />
        {prev && (
          <span className="exo-prev" title="Dernière fois">
            S{prev.weekNum} : {prev.value}
          </span>
        )}
      </div>
    </div>
  )
}

export default function MuscuBody({ workout, weekNum }) {
  const w = workouts[workout]
  if (!w) return null
  return (
    <div className="muscu-body">
      <p className="muscu-sub">{w.sub}</p>
      {w.warmup && (
        <p className="warmup-note"><b>Échauffement</b> · {w.warmup}</p>
      )}
      {w.exercises.map((exo, i) => (
        <ExoRow key={i} exo={exo} workout={workout} index={i} weekNum={weekNum} />
      ))}
      {w.extra && <p className="warmup-note">{w.extra}</p>}
      <p className="muscu-tip">
        💡 Double progression : quand tu atteins le haut de la fourchette de reps sur toutes
        les séries → tu montes le poids et tu repars en bas.
      </p>
    </div>
  )
}
