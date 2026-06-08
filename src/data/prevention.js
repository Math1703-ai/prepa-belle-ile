// ─────────────────────────────────────────────────────────────
//  PRÉVENTION — Péroniers / fibulaires + Mobilité
//  Protocole vérifié (sources kiné/physio : E3 Rehab, Physiopedia,
//  OrthoInfo AAOS, essai clinique 2024…). Montre-le à ton kiné.
// ─────────────────────────────────────────────────────────────

export const peroneens = {
  intro:
    'Tes péroniers (muscles sur le côté externe du mollet, près de la cheville) « tirent » un peu sans vraie douleur, et ton kiné veut les remettre au travail. Bonne nouvelle : ce n’est pas une blessure installée, juste un manque de tonus. Leur job = l’éversion (tourner la plante du pied vers l’extérieur) et stabiliser la cheville sur terrain irrégulier — exactement ce dont tu as besoin sur le GR340. On avance prudemment (tes antécédents chevilles/genou).',
  frequence:
    'Phase 1 : 2×/semaine, à caler sur tes séances jambes (lundi & mercredi) ; l’équilibre peut se faire tous les jours. Phases 2-3 : 3×/semaine si bien toléré (ex. lun/mer/ven).',
  astuce: 'Travaille toujours dans 2 positions de cheville (à 90° ET pointe tendue) : ça cible mieux les 2 muscles.',
  phases: [
    {
      titre: 'Semaines 1-3 · Activation & contrôle',
      objectif: 'Réveiller les péroniers, retrouver une éversion propre et un appui stable. Lent et appliqué, sans chercher la charge.',
      exos: [
        { nom: 'Éversion résistée à l’élastique (l’exercice central)', dose: '3 × 15/côté · 2 s poussée / 3 s retour freiné', cue: 'Le mouvement vient de la CHEVILLE, pas de la hanche : ne fais pas pivoter toute la jambe. Talon dans l’axe. Une partie à 90°, une partie pointe tendue.' },
        { nom: 'Équilibre sur un pied (proprioception niv. 1)', dose: '3 × 60 s/côté · sol dur, yeux ouverts', cue: 'Garde la base du gros orteil plaquée au sol. Bras croisés, buste calme, sans poser l’autre pied. Peut se faire chaque jour.' },
        { nom: 'Montées sur la pointe, 2 pieds (mollets)', dose: '3 × 25 · descente lente', cue: 'Pression égale sur tout l’avant-pied, sans rouler vers le gros ou le petit orteil. Ne laisse pas la cheville partir vers l’extérieur.' },
      ],
    },
    {
      titre: 'Semaines 4-6 · Renforcement & proprioception',
      objectif: 'Augmenter la charge, passer en appui sur un pied, ajouter du latéral. On n’y passe que si la phase 1 ne tire pas le lendemain.',
      exos: [
        { nom: 'Éversion à l’élastique (résistance ↑)', dose: '3 × 25 · élastique plus dur', cue: 'Le bord externe du pied monte vers le plafond, descente lente. Toujours les 2 positions, mouvement propre.' },
        { nom: 'Montées sur la pointe sur UN pied (mollets)', dose: '3 × 15 à plat → 3-4 × 8-15 sur une marche', cue: 'Si ça tire/fait mal pendant la descente, c’est trop de charge : réduis. Ajoute du poids très progressivement.' },
        { nom: 'Pas chassés latéraux à l’élastique', dose: '10-15 pas/direction · 2-3 A/R', cue: 'Élastique au-dessus des genoux, petite flexion, reste bas. Ne laisse pas les genoux rentrer.' },
        { nom: 'Équilibre niv. 2 (instable / yeux fermés)', dose: '3 × 60 s · 1) yeux fermés 2) coussin yeux ouverts 3) coussin yeux fermés', cue: 'Passe à l’étape suivante seulement quand l’actuelle est facile et propre.' },
      ],
    },
    {
      titre: 'Semaines 7-8 · Entretien & pliométrie (prudence)',
      objectif: 'Préparer la cheville aux appuis rapides et latéraux du trail. Seulement si la base est solide (montées sur 1 pied indolores, équilibre symétrique). Ne saute JAMAIS directement aux sauts.',
      exos: [
        { nom: 'Éversion + équilibre (entretien)', dose: 'Éversion 3 × 25 + équilibre 3 × 60 s · 1-2×/sem', cue: 'On conserve les acquis sans chercher à progresser.' },
        { nom: 'Sautillements sur place puis latéraux', dose: '3 × 30 s · mains sur les hanches', cue: 'Réception souple et silencieuse. Si l’atterrissage est instable, reste à l’étape précédente.' },
        { nom: 'Sauts contrôlés 2 pieds', dose: '3 × 8 · 2 pieds → 2 pieds', cue: 'Atterris en souplesse, genou aligné au-dessus du pied (pas de genou qui rentre). Qualité > quantité.' },
        { nom: 'Petits sauts latéraux sur 1 pied (lateral hops)', dose: '3 × 6 · 1 pied → 1 pied', cue: 'Bloque l’atterrissage 1-2 s (« stick the landing »). Réception stable et silencieuse, sinon régresse.' },
      ],
    },
  ],
  alertes: [
    'Réduis la charge à la séance suivante si ça tire/fait mal le lendemain (tu as progressé trop vite).',
    'Réduis si la douleur dépasse 3/10 pendant le renfort, ou si ça fait mal pendant la descente des mollets.',
    'Arrête et consulte ton kiné si tu sens un claquement / ressaut sur le côté externe de la cheville.',
    'Une variable à la fois : n’augmente pas le kilométrage ET le renfort en même temps.',
    'Surveille ton ressenti 24 h après chaque séance : c’est ton meilleur indicateur de dosage.',
  ],
}

export const mobilite = {
  intro:
    'Gagner en souplesse de cheville (flexion vers l’avant, genou au-dessus des orteils → amortir les descentes) et libérer les hanches. Règle clé : AVANT de courir = dynamique (on bouge) ; APRÈS / le soir = tenu (30-60 s). 4 à 6×/semaine, 10 min suffisent. Un étirement = inconfort tolérable, jamais une douleur vive.',
  chevilles: [
    { nom: 'Genou au mur (l’exercice clé)', dose: '3 × 10/côté · pause 2-3 s en bas', cue: 'Le talon ne décolle JAMAIS. Le genou part droit vers l’avant au-dessus du 2e/3e orteil. Recule le pied d’1 cm quand tu touches le mur facilement.' },
    { nom: 'Cercles de cheville (Ankle CARs)', dose: '3-5 cercles lents/sens/côté', cue: 'Seule la cheville bouge. Le plus grand cercle possible, très lentement : c’est le contrôle qui compte. Idéal en échauffement.' },
    { nom: 'Étirement mollet jambe TENDUE', dose: '30-60 s · 3×/jambe', cue: 'Face au mur, jambe arrière tendue, genou droit, talon collé. Pousse le bassin vers le mur. Plutôt après la course.' },
    { nom: 'Étirement soléaire genou FLÉCHI', dose: '30-60 s · 3×/jambe', cue: 'Même position mais plie le genou arrière, talon au sol. Tu sens l’étirement plus bas. Muscle d’endurance à ne pas négliger.' },
    { nom: 'Pédalage chien tête en bas', dose: '10-20 pédalages · 1-2 séries', cue: 'En V inversé, plie un genou et pousse l’autre talon vers le sol, alterne. Sans à-coups.' },
    { nom: 'Squat profond talons au sol', dose: '3 × 30 s, ou 10 oscillations', cue: 'Squat complet, talons collés, genoux loin par-dessus les orteils. C’est le geste exact de l’amorti en descente technique.' },
  ],
  hanches: [
    { nom: 'Balancements de jambe (leg swings)', dose: '10-15/jambe · 2 plans', cue: 'Tiens-toi à un mur. C’est la jambe qui bouge, pas le dos : tronc droit. Amplitude progressive. Avant la course.' },
    { nom: 'Cercles de hanche (Hip CARs)', dose: '3-5 grands cercles lents/hanche', cue: 'Monte le genou vers la poitrine, ouvre sur le côté, envoie vers l’arrière. Reste du corps gainé. Avant la course.' },
    { nom: 'World’s Greatest Stretch', dose: '5 reps/côté · en mouvement', cue: 'Grande fente, main au sol côté pied avant, ouvre l’autre bras vers le ciel en tournant le buste. Avant la course.' },
    { nom: 'Bascules 90/90 (hip switches)', dose: '8-12 bascules', cue: 'Assis, une jambe devant à 90°, l’autre sur le côté à 90°. Fais pivoter les 2 genoux d’un côté à l’autre, dos droit. Avant la course.' },
    { nom: 'Couch stretch (fléchisseurs / psoas)', dose: '30-60 s/jambe', cue: 'Genou au sol, pied arrière relevé contre un mur. Serre le fessier arrière et rentre le bassin (ne cambre pas). Après la course.' },
    { nom: 'Posture du pigeon', dose: '30-60 s/côté', cue: 'Jambe avant pliée, jambe arrière tendue. Bassin bien carré. Descends le buste en respirant, sans forcer. Après la course.' },
    { nom: 'Adducteurs (adductor rock back)', dose: '8-10 va-et-vient, ou 30-40 s', cue: 'À quatre pattes, écarte un genou et recule les fesses vers les talons. Garde le dos PLAT. Après la course.' },
  ],
}

export const sources = [
  { title: 'E3 Rehab — Peroneal Tendinopathy', url: 'https://e3rehab.com/peroneal/' },
  { title: 'Essai clinique — Peroneus brevis vs longus training (2024)', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10930769/' },
  { title: 'OrthoInfo (AAOS) — Foot & Ankle Conditioning', url: 'https://orthoinfo.aaos.org/en/recovery/foot-and-ankle-conditioning-program/' },
  { title: 'Physiopedia — Peroneal Tendinopathy', url: 'https://www.physio-pedia.com/Peroneal_Tendinopathy' },
  { title: 'Mike Reinold — Ankle Mobility for Dorsiflexion', url: 'https://mikereinold.com/ankle-mobility-exercises-to-improve-dorsiflexion/' },
  { title: 'Cleveland Clinic — The 90/90 Stretch', url: 'https://health.clevelandclinic.org/90-90-stretch' },
]
