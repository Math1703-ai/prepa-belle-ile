import { useRef, useState } from 'react'
import { useLocalStorage } from '../hooks/useLocalStorage.js'
import { defaultProfile, paceZones, fmtPace, imc } from '../profile.js'
import { downloadBackup, importFromFile, resetAll } from '../storage.js'

export default function ProfilTab() {
  const [profile, setProfile] = useLocalStorage('belleile:profile', defaultProfile)
  const [weights, setWeights] = useLocalStorage('belleile:weights', [])
  const [newWeight, setNewWeight] = useState('')
  const [toast, setToast] = useState('')
  const fileRef = useRef(null)
  const set = (patch) => setProfile((p) => ({ ...p, ...patch }))

  const z = paceZones(profile.tenK)
  const bmi = imc(parseFloat(profile.poids), parseFloat(profile.taille))

  const addWeight = () => {
    const kg = parseFloat(String(newWeight).replace(',', '.'))
    if (isNaN(kg)) return
    const d = new Date()
    const date = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
    setWeights((w) => [...w.filter((x) => x.date !== date), { date, kg }].sort((a, b) => a.date.localeCompare(b.date)))
    setProfile((p) => ({ ...p, poids: kg }))
    setNewWeight('')
    flash('Pesée ajoutée ✓')
  }

  const flash = (m) => { setToast(m); setTimeout(() => setToast(''), 2500) }

  const onImport = async (e) => {
    const f = e.target.files?.[0]
    if (!f) return
    try {
      const n = await importFromFile(f)
      flash(`${n} données importées ✓ — rechargement…`)
      setTimeout(() => window.location.reload(), 900)
    } catch {
      flash('❌ Fichier invalide')
    }
  }

  const onReset = () => {
    if (window.confirm('Tout effacer ? (séances cochées, charges, notes, poids…) Cette action est irréversible. Pense à exporter avant.')) {
      resetAll()
      window.location.reload()
    }
  }

  const initial = (profile.prenom || 'M').trim().charAt(0).toUpperCase()

  return (
    <div className="profiltab tabview">
      <div className="card">
        <div className="profile-head">
          <div className="avatar">{initial}</div>
          <div className="profile-id">
            <strong>{profile.prenom || 'Athlète'}, {profile.age || '—'} ans</strong>
            <div className="obj">{profile.objectif}</div>
          </div>
        </div>
        <div className="profile-form">
          <label className="field"><span>Prénom</span><input value={profile.prenom} onChange={(e) => set({ prenom: e.target.value })} /></label>
          <label className="field"><span>Âge</span><input inputMode="numeric" value={profile.age} onChange={(e) => set({ age: e.target.value })} /></label>
          <label className="field"><span>Taille (cm)</span><input inputMode="numeric" value={profile.taille} onChange={(e) => set({ taille: e.target.value })} /></label>
          <label className="field"><span>Poids (kg)</span><input inputMode="decimal" value={profile.poids} onChange={(e) => set({ poids: e.target.value })} /></label>
          <label className="field"><span>Record 10 km (mm:ss)</span><input value={profile.tenK} onChange={(e) => set({ tenK: e.target.value })} placeholder="43:45" /></label>
          <label className="field"><span>IMC</span><input value={bmi || '—'} disabled /></label>
          <label className="field wide"><span>Objectif</span><input value={profile.objectif} onChange={(e) => set({ objectif: e.target.value })} /></label>
        </div>
      </div>

      <h3 className="block-title">🏃 Tes allures (calculées sur ton 10 km)</h3>
      <div className="zones">
        <div className="zone"><div className="zt">Easy / récup</div><div className="zv">{z ? `${fmtPace(z.easyLow)}–${fmtPace(z.easyHigh)}` : '—'}</div><div className="zd">/km · la majorité de tes runs</div></div>
        <div className="zone"><div className="zt">Sortie longue</div><div className="zv">{z ? `${fmtPace(z.longLow)}–${fmtPace(z.longHigh)}` : '—'}</div><div className="zd">/km · encore plus tranquille</div></div>
        <div className="zone"><div className="zt">Allure 10 km</div><div className="zv">{z ? fmtPace(z.tenKpace) : '—'}</div><div className="zd">/km · ta référence</div></div>
      </div>

      <h3 className="block-title">⚖️ Suivi du poids</h3>
      <div className="card info-box">
        <div className="settings-row" style={{ alignItems: 'flex-end' }}>
          <label className="field" style={{ flex: 1 }}>
            <span>Poids du jour (kg)</span>
            <input inputMode="decimal" value={newWeight} onChange={(e) => setNewWeight(e.target.value)} placeholder="ex : 82,5" />
          </label>
          <button className="btn primary" onClick={addWeight}>Ajouter</button>
        </div>
        <p className="muted" style={{ fontSize: 12.5, margin: '10px 0 0' }}>
          {weights.length ? `${weights.length} pesée(s) · dernière : ${weights[weights.length - 1].kg} kg. Courbe dans l’onglet Stats.` : 'Ajoute ta première pesée pour suivre la courbe (onglet Stats).'}
        </p>
      </div>

      <h3 className="block-title">💾 Mes données</h3>
      <div className="card info-box">
        <p style={{ margin: '0 0 12px', fontSize: 13 }}>Tes données sont stockées sur cet appareil. <strong>Exporte régulièrement</strong> (surtout avant de vider le cache du navigateur ou changer de téléphone).</p>
        <div className="settings-row">
          <button className="btn primary" onClick={() => { downloadBackup(); flash('Sauvegarde téléchargée ✓') }}>⬇️ Exporter</button>
          <button className="btn" onClick={() => fileRef.current?.click()}>⬆️ Importer</button>
          <button className="btn danger" onClick={onReset}>🗑️ Réinitialiser</button>
        </div>
        <input ref={fileRef} type="file" accept="application/json,.json" style={{ display: 'none' }} onChange={onImport} />
        {toast && <div className="toast">{toast}</div>}
      </div>

      <h3 className="block-title">📲 Installer sur l’iPhone</h3>
      <div className="card info-box">
        <ol className="install-steps">
          <li>Ouvre cette page dans <strong>Safari</strong>.</li>
          <li>Touche le bouton <strong>Partager</strong> (carré avec une flèche ↑).</li>
          <li>Choisis <strong>« Sur l’écran d’accueil »</strong>.</li>
          <li>L’icône apparaît : l’appli s’ouvre en plein écran et marche hors-ligne. 🎉</li>
        </ol>
        <p className="muted" style={{ fontSize: 12, margin: '8px 0 0' }}>Sur Android : menu ⋮ de Chrome → « Ajouter à l’écran d’accueil ».</p>
      </div>

      <p className="footer-sub center" style={{ marginTop: 18 }}>Prépa GR340 · faite pour toi 💪</p>
    </div>
  )
}
