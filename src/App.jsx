import { useState } from 'react'
import { meta } from './data/program.js'
import { useLocalStorage } from './hooks/useLocalStorage.js'
import { currentWeekNum, daysToRace, globalProgress } from './utils.js'
import WeekTab from './components/WeekTab.jsx'
import StatsTab from './components/StatsTab.jsx'
import SeancesTab from './components/SeancesTab.jsx'
import IleTab from './components/IleTab.jsx'
import ProfilTab from './components/ProfilTab.jsx'

const TABS = [
  { id: 'semaine', label: 'Semaine', icon: '📅' },
  { id: 'stats', label: 'Stats', icon: '📊' },
  { id: 'seances', label: 'Séances', icon: '🏋️' },
  { id: 'ile', label: 'Belle-Île', icon: '🏝️' },
  { id: 'profil', label: 'Profil', icon: '👤' },
]

export default function App() {
  const [done, setDone] = useLocalStorage('belleile:done', {})
  const [tab, setTab] = useState('semaine')
  const [selected, setSelected] = useState(() => currentWeekNum())

  const g = globalProgress(done)
  const pct = g.total ? Math.round((g.completed / g.total) * 100) : 0
  const j = daysToRace(meta.raceDate)

  return (
    <div className="app">
      <header className="hero">
        <div className="hero-eyebrow">{meta.objective}</div>
        <h1>{meta.title}</h1>
        <div className="hero-sub">{meta.subtitle}</div>
        <div className="hero-stats">
          <span className="hero-pill">{j > 0 ? `J-${j}` : 'Jour J 🚀'}</span>
          <div className="hero-bar"><div className="hero-bar-fill" style={{ width: `${pct}%` }} /></div>
          <span className="hero-pct">{pct}%</span>
        </div>
      </header>

      <main>
        {tab === 'semaine' && <WeekTab selected={selected} setSelected={setSelected} done={done} setDone={setDone} />}
        {tab === 'stats' && <StatsTab done={done} setSelected={setSelected} setTab={setTab} />}
        {tab === 'seances' && <SeancesTab />}
        {tab === 'ile' && <IleTab />}
        {tab === 'profil' && <ProfilTab />}
      </main>

      <footer className="footer">
        <span>Allez Mathieu 💪 · finir &gt; performer</span>
        <span className="footer-sub">Données sur ton téléphone · hors-ligne après la 1ère visite</span>
      </footer>

      <nav className="bottomnav">
        {TABS.map((t) => (
          <button key={t.id} className={`navbtn ${tab === t.id ? 'on' : ''}`} onClick={() => { setTab(t.id); window.scrollTo({ top: 0, behavior: 'smooth' }) }}>
            <span className="ico">{t.icon}</span>
            <span>{t.label}</span>
          </button>
        ))}
      </nav>
    </div>
  )
}
