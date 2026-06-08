import { weeks } from './data/program.js'

// Clé d'une séance (pour le suivi "fait / pas fait")
export const slotKey = (weekNum, day, slot) => `${weekNum}:${day}:${slot}`

// Toutes les séances "cochables" d'une semaine (on ignore le repos)
export function weekSlots(week) {
  const out = []
  for (const d of week.days) {
    if (d.main && d.main.kind !== 'rest') out.push({ key: slotKey(week.num, d.day, 'main') })
    if (d.comp && d.comp.kind !== 'rest') out.push({ key: slotKey(week.num, d.day, 'comp') })
  }
  return out
}

export function weekProgress(week, done) {
  const slots = weekSlots(week)
  const completed = slots.filter((s) => done[s.key]).length
  return { completed, total: slots.length }
}

export function globalProgress(done) {
  let completed = 0
  let total = 0
  for (const w of weeks) {
    const p = weekProgress(w, done)
    completed += p.completed
    total += p.total
  }
  return { completed, total }
}

// Combien de km de course loggés au total (somme des champs "km")
export function totalKm() {
  let sum = 0
  for (const w of weeks) {
    for (const d of w.days) {
      try {
        const raw = localStorage.getItem(`run:${w.num}:${d.day}`)
        if (raw) {
          const v = JSON.parse(raw)
          const km = parseFloat(String(v.km).replace(',', '.'))
          if (!isNaN(km)) sum += km
        }
      } catch {
        /* ignore */
      }
    }
  }
  return Math.round(sum * 10) / 10
}

// Pour la double progression : dernière valeur loggée pour cet exo
// sur une semaine ANTÉRIEURE (la plus récente).
export function prevExo(workout, exoIndex, currentWeekNum) {
  for (let n = currentWeekNum - 1; n >= 1; n--) {
    try {
      const raw = localStorage.getItem(`exo:${n}:${workout}:${exoIndex}`)
      if (raw) {
        const v = JSON.parse(raw)
        if (v && String(v).trim() !== '') return { weekNum: n, value: v }
      }
    } catch {
      /* ignore */
    }
  }
  return null
}

// Numéro de la semaine en cours selon la date du jour
export function currentWeekNum() {
  const today = new Date()
  const t = new Date(today.getFullYear(), today.getMonth(), today.getDate()).getTime()
  for (const w of weeks) {
    const start = new Date(w.start + 'T00:00:00').getTime()
    const end = new Date(w.end + 'T23:59:59').getTime()
    if (t >= start && t <= end) return w.num
  }
  // avant le début → semaine 1 ; après la fin → dernière semaine
  const firstStart = new Date(weeks[0].start + 'T00:00:00').getTime()
  if (t < firstStart) return 1
  return weeks[weeks.length - 1].num
}

// Jour de la semaine (Lun..Dim) d'aujourd'hui, ou null
export function todayDayCode() {
  const codes = ['Dim', 'Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam']
  return codes[new Date().getDay()]
}

// Km de course loggés pour une semaine donnée
export function weekKmDone(weekNum) {
  const w = weeks.find((x) => x.num === weekNum)
  if (!w) return 0
  let sum = 0
  for (const d of w.days) {
    try {
      const raw = localStorage.getItem(`run:${weekNum}:${d.day}`)
      if (raw) {
        const km = parseFloat(String(JSON.parse(raw).km).replace(',', '.'))
        if (!isNaN(km)) sum += km
      }
    } catch {
      /* ignore */
    }
  }
  return Math.round(sum * 10) / 10
}

// Série de km réalisés par semaine (pour le graphe)
export function weeklyKmSeries() {
  return weeks.map((w) => ({ num: w.num, km: weekKmDone(w.num) }))
}

// Sommeil moyen loggé (toutes les entrées well:*)
export function sleepAvg() {
  let sum = 0
  let n = 0
  for (let i = 0; i < localStorage.length; i++) {
    const k = localStorage.key(i)
    if (k && k.startsWith('well:')) {
      try {
        const v = JSON.parse(localStorage.getItem(k))
        const s = parseFloat(String(v.sleep).replace(',', '.'))
        if (!isNaN(s) && s > 0) { sum += s; n++ }
      } catch { /* ignore */ }
    }
  }
  return n ? Math.round((sum / n) * 10) / 10 : 0
}

// Index de phase du protocole péroniers selon la semaine (0,1,2)
export function peroneensPhase(weekNum) {
  if (weekNum <= 3) return 0
  if (weekNum <= 6) return 1
  return 2
}

// Nombre de jours avant le jour J
export function daysToRace(raceDate) {
  const today = new Date()
  const t0 = new Date(today.getFullYear(), today.getMonth(), today.getDate()).getTime()
  const t1 = new Date(raceDate + 'T00:00:00').getTime()
  return Math.round((t1 - t0) / (1000 * 60 * 60 * 24))
}
