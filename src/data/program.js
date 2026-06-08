// ─────────────────────────────────────────────────────────────
//  PROGRAMME — PRÉPA GR340 BELLE-ÎLE · été 2026
//  Toutes les données du plan. Modifie ici, l'appli suit.
// ─────────────────────────────────────────────────────────────

export const meta = {
  title: 'Prépa GR340',
  subtitle: 'Tour de Belle-Île',
  objective: '~85 km · ~2800 m D+',
  raceDate: '2026-08-01', // jour J (week-end 1-2 août)
  raceLabel: '1-2 août 2026',
  start: '2026-06-08',
}

// Type de séance → couleur + emoji (look sport sombre & énergique)
export const types = {
  jambes:   { label: 'Jambes',        emoji: '🦵', color: '#f59e0b' },
  run:      { label: 'Course',        emoji: '🏃', color: '#2dd4bf' },
  cotes:    { label: 'Côtes',         emoji: '⛰️', color: '#38bdf8' },
  long:     { label: 'Sortie longue', emoji: '🏔️', color: '#ff7a59' },
  push:     { label: 'Push',          emoji: '💪', color: '#a78bfa' },
  pull:     { label: 'Pull',          emoji: '🪢', color: '#a78bfa' },
  epaules:  { label: 'Épaules',       emoji: '🎯', color: '#f5c451' },
  mobilite: { label: 'Mobilité',      emoji: '🧘', color: '#94a3b8' },
  repos:    { label: 'Repos',         emoji: '😴', color: '#64748b' },
}

// ── Les 5 séances muscu (référence détaillée, identiques chaque semaine) ──
export const workouts = {
  jambes1: {
    type: 'jambes',
    name: 'Jambes #1 — Force',
    sub: 'Force + chaîne postérieure + prévention · Mercredi',
    warmup: '5-10 min vélo/rameur + 10 squats au poids du corps + mobilité hanches/chevilles (onglet Séances › Mobilité).',
    extra: 'Le bloc péroniers fait partie de ton protocole de prévention détaillé (onglet Séances › Prévention péroniers). Alternatives : SDT roumain → good morning ; bulgare → fentes ; hip thrust → pont fessier lesté.',
    exercises: [
      { name: 'Soulevé de terre roumain', scheme: '3-4 × 6-8', note: 'Chaîne postérieure' },
      { name: 'Squat bulgare / fentes marchées', scheme: '3 × 8-10/jambe', note: 'Unilatéral = stabilité de course' },
      { name: 'Hip thrust', scheme: '3 × 8-12', note: 'Fessiers = tes hanches' },
      { name: 'Mollets debout lourds', scheme: '4 × 10-12', note: '' },
      { name: 'Péroniers (éversion élastique + équilibre unipodal)', scheme: '3 × 15-20/côté', note: 'Ton point faible 👈' },
    ],
  },
  jambes2: {
    type: 'jambes',
    name: 'Jambes #2 — Léger / excentrique',
    sub: 'Descentes du GR + prévention · Lundi',
    warmup: '5 min vélo + mobilité chevilles. Séance légère : on prépare les descentes, on ne va pas à l’échec.',
    extra: 'Le step-down excentrique = ton arme anti-courbatures de descente : descends en 3-4 s. Alternatives : step-down → squat sur 1 jambe contrôlé ; soléaire assis → mollet genou fléchi.',
    exercises: [
      { name: 'Step-down excentrique (descente lente d’une marche)', scheme: '3 × 8/jambe', note: 'Prépare les quadris aux descentes' },
      { name: 'Fentes arrière légères', scheme: '3 × 12/jambe', note: '' },
      { name: 'Mollets assis (soléaire)', scheme: '3 × 15', note: '' },
      { name: 'Gainage anti-rotation (planche, dead bug)', scheme: '3 séries', note: '' },
      { name: 'Mobilité hanches + chevilles', scheme: '10 min', note: '' },
    ],
  },
  push: {
    type: 'push',
    name: 'Push — Pecs / triceps / épaule antérieure',
    sub: 'RIR 1-2 sur les gros, 0-1 sur les isolations · Mardi',
    warmup: '2 séries légères de développé pour monter en charge + rotations d’épaules. Course AVANT la muscu si même jour.',
    extra: 'Alternatives : développé couché → haltères (plus doux pour les épaules) ; dips → développé décliné ; extension corde → barre EZ.',
    exercises: [
      { name: 'Développé couché (barre / haltères)', scheme: '4 × 5-8', note: 'RIR 1-2' },
      { name: 'Développé incliné haltères', scheme: '3 × 8-12', note: 'RIR 1-2' },
      { name: 'Dips lestés ou écarté poulie', scheme: '3 × 10-12', note: 'RIR 1' },
      { name: 'Élévations latérales', scheme: '3 × 12-20', note: 'RIR 0-1' },
      { name: 'Extension triceps poulie corde', scheme: '3 × 10-15', note: 'RIR 1' },
      { name: 'Extension triceps overhead', scheme: '3 × 10-15', note: 'RIR 1' },
    ],
  },
  pull: {
    type: 'pull',
    name: 'Pull — Dos / biceps / delt postérieur',
    sub: 'RIR 1-2 sur les gros, 0-1 sur les isolations · Jeudi',
    warmup: '2 séries légères de tirage + face pull à vide. Course (côtes) AVANT la muscu.',
    extra: 'Alternatives : tractions → tirage vertical assisté ; rowing barre → rowing haltère 1 bras ; curl barre → haltères en alterné.',
    exercises: [
      { name: 'Tractions ou tirage vertical', scheme: '4 × 6-10', note: 'RIR 1-2' },
      { name: 'Rowing barre ou haltère 1 bras', scheme: '3 × 8-12', note: 'RIR 1-2' },
      { name: 'Tirage horizontal poulie', scheme: '3 × 10-12', note: 'RIR 1' },
      { name: 'Face pull', scheme: '3 × 15-20', note: 'RIR 0-1' },
      { name: 'Curl barre ou haltères', scheme: '3 × 8-12', note: 'RIR 1' },
      { name: 'Curl incliné ou marteau', scheme: '3 × 10-15', note: 'RIR 0-1' },
    ],
  },
  epaules: {
    type: 'epaules',
    name: 'Épaules 🎯 — ta séance qui change tout',
    sub: 'Ta seule zone de progression. Delts latéraux + postérieurs ~10 séries/sem · Vendredi',
    warmup: 'Face pull léger + rotations + 1-2 séries légères de développé. Jambes au repos aujourd’hui → tu peux pousser ici.',
    extra: 'C’est TA séance de progression : note bien tes charges, vise le haut de la fourchette puis monte. Alternatives : militaire barre → haltères (épaules sensibles) ; élévations → à la poulie pour la tension constante.',
    exercises: [
      { name: 'Développé militaire / overhead haltères', scheme: '4 × 6-10', note: 'RIR 1-2 · masse + force' },
      { name: 'Élévations latérales', scheme: '4 × 12-20', note: 'RIR 0-1 · LE mouvement de largeur, contrôlé, pas de balancier' },
      { name: 'Élévations latérales poulie (1 bras)', scheme: '3 × 12-15', note: 'RIR 0-1 · tension constante, drop set sur la dernière' },
      { name: 'Oiseau / reverse pec deck', scheme: '4 × 15-20', note: 'RIR 0-1 · delt postérieur' },
      { name: 'Face pull', scheme: '3 × 15-20', note: 'RIR 0-1 · arrière d’épaule sous-développé chez toi' },
      { name: 'Shrugs (trapèzes)', scheme: '3 × 12-15', note: 'RIR 1 · optionnel' },
    ],
  },
  mobilite: {
    type: 'mobilite',
    name: 'Mobilité',
    sub: 'Complément léger · 10 min · Lundi',
    extra: 'Routine complète (chevilles + hanches, avec les bons mouvements) dans l’onglet Séances › Mobilité.',
    exercises: [
      { name: 'Genou au mur (cheville)', scheme: '3 × 10/côté', note: 'Talon au sol, genou au-dessus des orteils' },
      { name: 'Cercles de cheville (CARs)', scheme: '3-5/sens', note: 'Lent, le plus grand cercle' },
      { name: 'Bascules 90/90 (hanches)', scheme: '8-12', note: 'Dos droit' },
      { name: 'World’s Greatest Stretch', scheme: '5/côté', note: 'Fente + rotation' },
    ],
  },
}

// ── Petits constructeurs de séances ──
const M = (workout, note) => ({ kind: 'muscu', workout, type: workouts[workout].type, note })
const R = (type, title, detail, sub) => ({ kind: 'run', type, title, detail, sub })
const REST = (
  title = 'Repos total',
  detail = 'Dimanche sacré. La récup, c’est là que tu progresses. N’y touche pas.',
) => ({ kind: 'rest', type: 'repos', title, detail })

const JAMBES1 = (note) => M('jambes1', note)
const JAMBES2 = (note) => M('jambes2', note)
const PUSH = () => M('push')
const PULL = () => M('pull')
const EPAULES = () => M('epaules')
const MOBILITE = () => M('mobilite')

// Construit une semaine "type" (Lun→Dim) à partir des runs de la semaine.
// opts : { skipJambes2, lunNote, jambes1Note }
function standardWeek(runs, opts = {}) {
  return [
    {
      day: 'Lun', label: 'Lundi',
      main: opts.skipJambes2 ? MOBILITE() : JAMBES2(),
      comp: opts.skipJambes2 ? null : MOBILITE(),
      note: opts.lunNote,
    },
    { day: 'Mar', label: 'Mardi', main: runs.mar, comp: PUSH() },
    { day: 'Mer', label: 'Mercredi', main: JAMBES1(opts.jambes1Note), comp: null },
    { day: 'Jeu', label: 'Jeudi', main: runs.jeu, comp: PULL() },
    { day: 'Ven', label: 'Vendredi', main: EPAULES(), comp: null },
    { day: 'Sam', label: 'Samedi', main: runs.sam, comp: null },
    { day: 'Dim', label: 'Dimanche', main: runs.dim || REST(), comp: null },
  ]
}

// ── Les 8 semaines ──
export const weeks = [
  {
    num: 1, phase: 'Base', label: 'Reprise', emoji: '⚠️',
    start: '2026-06-08', end: '2026-06-14', dates: '8 → 14 juin', volume: '~28-30 km',
    note: 'Semaine mémoire allégée. Deadline le 10 → priorité = rendre. Sauter une séance cette semaine ≠ grave.',
    days: standardWeek({
      mar: R('run', 'Easy 45 min', 'Allure conversation, tout en aisance. Tu dois pouvoir parler en courant.'),
      jeu: R('cotes', '6 × 1 min côte', 'Montée soutenue, descente en marche pour récupérer. + 15 min easy autour.'),
      sam: R('long', 'Long 1h30', 'Vallonné. Alterne 20 min course / 3 min marche. Cherche un peu de D+.', '~14-16 km'),
    }),
  },
  {
    num: 2, phase: 'Base', label: 'Volume', emoji: '📈',
    start: '2026-06-15', end: '2026-06-21', dates: '15 → 21 juin', volume: '~34-38 km',
    note: 'On installe le volume tranquillement.',
    days: standardWeek({
      mar: R('run', 'Easy 55 min', 'Allure conversation.'),
      jeu: R('cotes', '8 × 1 min côte', 'Montée soutenue, descente marche. + 15 min easy.'),
      sam: R('long', 'Long 1h50 - 2h', 'Cherche le D+, descends en courant pour habituer les quadris.'),
    }),
  },
  {
    num: 3, phase: 'Base', label: 'Volume +', emoji: '📈',
    start: '2026-06-22', end: '2026-06-28', dates: '22 → 28 juin', volume: '~42-46 km',
    note: 'Plus haut volume du bloc base. Commence à tester ton ravito.',
    days: standardWeek({
      mar: R('run', 'Easy 1h', 'Allure conversation.'),
      jeu: R('cotes', '10 × 1 min côte', 'Montée soutenue, descente marche. + 15 min easy.'),
      sam: R('long', 'Long 2h20 - 2h30', 'Marche-course 25 min / 4 min. Teste un gel à mi-parcours.'),
    }),
  },
  {
    num: 4, phase: 'Décharge', label: 'Récup', emoji: '🔋',
    start: '2026-06-29', end: '2026-07-05', dates: '29 juin → 5 juil', volume: '~30-32 km',
    note: 'Tu allèges pour de vrai (course ET muscu en deload : volume réduit). C’est ça qui fait progresser.',
    days: standardWeek({
      mar: R('run', 'Easy 40 min', 'Relâché.'),
      jeu: R('run', 'Easy 35 min + 4 strides', 'Strides = 4 accélérations progressives de ~20 s en fin de séance.'),
      sam: R('long', 'Long 1h30 - 1h45', 'Souple, plaisir, pas de montre.'),
    }, { jambes1Note: 'Deload : baisse le volume (moins de séries).' }),
  },
  {
    num: 5, phase: 'Spécifique', label: '1er back-to-back', emoji: '🔁',
    start: '2026-07-06', end: '2026-07-12', dates: '6 → 12 juil', volume: '~48-52 km',
    note: 'La charge jambes bascule du gym vers la course. Jambes #2 du lundi SAUTÉE (compensée par le run du dimanche).',
    days: standardWeek({
      mar: R('run', 'Easy 1h', 'Allure conversation.'),
      jeu: R('cotes', 'Côtes longues : 5 × 2 min', 'Effort soutenu en montée. Descente technique contrôlée (travail des quadris).'),
      sam: R('long', 'Long 2h45 - 3h', 'Max D+. Sac sur le dos + ravito testé toutes les 40-45 min.'),
      dim: R('run', 'Run easy 1h (back-to-back)', 'Sur jambes fatiguées. Très lent, c’est NORMAL et c’est le but.'),
    }, {
      skipJambes2: true,
      lunNote: 'Jambes #2 sautée cette semaine — compensée par le run du dimanche.',
    }),
  },
  {
    num: 6, phase: 'Spécifique', label: 'PIC · Répét générale', emoji: '🔝',
    start: '2026-07-13', end: '2026-07-19', dates: '13 → 19 juil', volume: '~55-62 km',
    note: 'Semaine la plus dure. Jambes #2 SAUTÉE, Jambes #1 allégée. Le gros long du samedi = ta vraie répétition de Belle-Île.',
    days: standardWeek({
      mar: R('run', 'Easy 50 min', 'Allure conversation.'),
      jeu: R('run', 'Easy 45 min + strides', 'Quelques accélérations courtes en fin de séance.'),
      sam: R('long', 'GROS LONG 4h - 4h30', 'Mode Belle-Île : terrain accidenté, marche-course complète, sac, ravito intégral (~200-250 kcal/h + eau), gestion des descentes. Ta vraie répét.', '~32-38 km'),
      dim: R('long', 'Marche-course 1h30 (back-to-back)', 'Sur jambes lourdes. LE back-to-back clé du plan.'),
    }, {
      skipJambes2: true,
      lunNote: 'Jambes #2 sautée cette semaine.',
      jambes1Note: 'Allégée — garde l’excentrique, baisse le volume.',
    }),
  },
  {
    num: 7, phase: 'Affûtage', label: 'Réduction', emoji: '📉',
    start: '2026-07-20', end: '2026-07-26', dates: '20 → 26 juil', volume: '~40-44 km',
    note: 'On réduit la charge, le corps absorbe le travail. Tu vas te sentir frais.',
    days: standardWeek({
      mar: R('run', 'Easy 50 min', 'Allure conversation.'),
      jeu: R('cotes', '4 × 2 min côte souple', 'Relâché, on entretient sans charger.'),
      sam: R('long', 'Long 2h30 - 3h relâché', 'Dernier vrai long. Profite.'),
    }),
  },
  {
    num: 8, phase: 'Affûtage', label: 'Taper → Jour J', emoji: '🏝️',
    start: '2026-07-27', end: '2026-08-02', dates: '27 juil → 2 août', volume: 'Taper',
    note: 'Muscu allégée : charges ↓, pas de jambes lourdes, garde quelques élévations latérales légères. On arrive frais et reposé.',
    days: [
      { day: 'Lun', label: 'Lundi', main: REST('Repos'), comp: null },
      { day: 'Mar', label: 'Mardi', main: R('run', 'Easy 40 min + 3 strides', 'Les jambes qui tournent, rien de plus.'), comp: null },
      { day: 'Mer', label: 'Mercredi', main: R('mobilite', 'Mobilité / activation', 'OU repos selon la forme. Écoute ton corps.'), comp: null },
      { day: 'Jeu', label: 'Jeudi', main: R('run', 'Easy 30 min relâché', 'Décontraction totale.'), comp: null },
      { day: 'Ven', label: 'Vendredi', main: REST('Repos total', 'Prépa matériel + ravito. Sommeil ++. Demain, c’est le jour. 🚀'), comp: null },
      { day: 'Sam', label: 'Samedi 1 août', main: R('long', 'GR340 🚀 BELLE-ÎLE', 'Le tour ! ~85 km / ~2800 m D+. Pars lent, marche les montées dès le km 1. Finir > performer.', 'JOUR J'), comp: null },
      { day: 'Dim', label: 'Dimanche 2 août', main: REST('Récup / suite', 'Repos bien mérité — ou suite/fin du tour selon ton timing. Champion. 🏆'), comp: null },
    ],
  },
]

// ── Le cadre (règles d'or du plan) ──
export const cadre = [
  'Dimanche = repos total, sacré. Tu n’y touches pas (sauf back-to-back en S5-S6).',
  'Si la fatigue monte, on sacrifie dans cet ordre : 1) Jambes #2  →  2) une séance haut du corps  →  JAMAIS la sortie longue.',
  'Ton vrai plafond, c’est le sommeil. +30-45 min/nuit = plus de gains que n’importe quel ajustement.',
  'Course toujours AVANT le haut du corps si même jour. Jamais de jambes lourdes la veille du long.',
]

// ── Guide d'allure / intensité par type de course ──
export const runGuide = {
  run: {
    rpe: '3-4 / 10',
    zone: 'Endurance fondamentale (Z2)',
    echauffement: 'Pars très tranquille les 5 premières minutes.',
    retour: 'Termine relâché, 5 min de marche si besoin.',
    paceKind: 'easy',
  },
  cotes: {
    rpe: 'Montée 7-8 / 10 · récup en marche',
    zone: 'Force / cardio en côte',
    echauffement: '10-15 min easy + 3 montées progressives avant les répétitions.',
    retour: '10 min easy pour évacuer.',
    paceKind: null,
  },
  long: {
    rpe: '3-5 / 10 · marche les côtes',
    zone: 'Endurance longue + durabilité (la priorité n°1)',
    echauffement: 'Pars lent, monte en température sur 15-20 min. La discipline du début fait la fin.',
    retour: 'Marche 5 min + mobilité légère. Reravitaille (protéines + glucides) dans l’heure.',
    paceKind: 'long',
  },
  mobilite: {
    rpe: 'Très doux',
    zone: 'Activation / récup',
    echauffement: '',
    retour: '',
    paceKind: null,
  },
}

// ── Rappels du jour J ──
export const raceDay = [
  'Pars LENT. Marche les montées dès le km 1.',
  'Cours le plat et les faux-plats descendants. Marche toutes les montées et descentes techniques.',
  'Mange et bois AVANT d’avoir faim/soif : ~200-250 kcal/h, gorgées régulières.',
  'Bâtons sans pointe / embouts seulement (pointes interdites sur le sentier).',
  'Péroniers / bas du dos qui chauffent → tu marches, tu étires, tu repars.',
  'Finir > performer. Zéro chrono.',
]
