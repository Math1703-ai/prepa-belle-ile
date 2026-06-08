// Profil par défaut + calculs d'allures personnalisés.

export const defaultProfile = {
  prenom: 'Mathieu',
  age: 23,
  taille: 186, // cm
  poids: 83, // kg (poids de départ)
  tenK: '43:45', // record 10 km (mm:ss)
  objectif: 'Finir le tour de Belle-Île · mi-course mi-marche · zéro chrono',
}

// "43:45" ou "43:45" → secondes
export function parseTime(str) {
  if (!str) return null
  const parts = String(str).split(':').map((x) => parseInt(x, 10))
  if (parts.some(isNaN)) return null
  if (parts.length === 2) return parts[0] * 60 + parts[1]
  if (parts.length === 3) return parts[0] * 3600 + parts[1] * 60 + parts[2]
  return null
}

// secondes/km → "5:37"
export function fmtPace(secPerKm) {
  if (!secPerKm || !isFinite(secPerKm)) return '—'
  const total = Math.round(secPerKm)
  const m = Math.floor(total / 60)
  const s = total % 60
  return `${m}:${String(s).padStart(2, '0')}`
}

// Zones d'allure dérivées du 10 km.
export function paceZones(tenK) {
  const total = parseTime(tenK)
  if (!total) return null
  const tenKpace = total / 10 // sec/km
  return {
    tenKpace,
    easyLow: tenKpace + 75, // easy = 10k + 1'15 à 2'00
    easyHigh: tenKpace + 120,
    longLow: tenKpace + 90, // long = un peu plus lent encore
    longHigh: tenKpace + 150,
    seuil: tenKpace - 10,
  }
}

// IMC (info simple)
export function imc(poids, tailleCm) {
  const t = tailleCm / 100
  if (!poids || !t) return null
  return Math.round((poids / (t * t)) * 10) / 10
}
