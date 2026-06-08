// ─────────────────────────────────────────────────────────────
//  BELLE-ÎLE — GR340 · données du parcours (recherche vérifiée)
//  Sources : FFRandonnée, Ultra des Vagues (trace officielle),
//  Visorando, Office de tourisme, BreizhGo Océane. (voir SOURCES)
// ─────────────────────────────────────────────────────────────

export const stats = {
  distance: '~85 km',
  distanceNote: 'le tour complet du sentier côtier',
  dplus: '~2800 m',
  dplusNote:
    'Le D+ varie beaucoup selon la source et la façon de mesurer : de ~1900 m (certaines traces GPS de courses) jusqu’à ~2800 m (estimations topo / D+ brut). On prépare sur ~2800 m pour être large — c’est plus prudent que l’inverse. Dans tous les cas, le dénivelé se fait en centaines de micro-bosses raides (altitude max ~70 m), pas en longues côtes : traite-le comme un vrai trail vallonné.',
  duree: '11-14 h',
  dureeNote: 'mi-course mi-marche (les ultra-traileurs : 7-9 h)',
  etapes: '4 villages',
  sens:
    'Sens horaire depuis Le Palais (nord d’abord : Sauzon, Poulains) → tu gardes la Côte Sauvage sud-ouest, la plus dure, pour quand tu es échauffé. MAIS choisis selon le vent du jour (Windguru la veille) : vent dominant d’ouest, courir 40 km face au vent coûte très cher.',
  terrain:
    'Single track côtier qui longe tout le littoral. Profil casse-pattes en dents de scie : des centaines de petites montées/descentes raides de 20-40 m dans les criques (altitude max ~70 m). Côte nord douce et roulante ; côte sauvage sud-ouest la plus exigeante (falaises de schiste, landes, plages).',
  difficulte: 'Modérée techniquement, mais physiquement difficile (cumul du D+).',
}

// Types de points → couleur + emoji (pour la carte et la légende)
export const pointTypes = {
  depart: { label: 'Départ / arrivée', color: '#2dd4bf', emoji: '🏁' },
  village: { label: 'Village (ravito)', color: '#34d399', emoji: '🏘️' },
  ravito: { label: 'Eau possible', color: '#38bdf8', emoji: '💧' },
  phare: { label: 'Phare', color: '#f5c451', emoji: '🗼' },
  pointe: { label: 'Pointe', color: '#a78bfa', emoji: '📍' },
  plage: { label: 'Plage', color: '#fbbf24', emoji: '🏖️' },
  site: { label: 'Site remarquable', color: '#ff7a59', emoji: '⭐' },
}

// Points ORDONNÉS dans le sens horaire (Le Palais → nord → ouest → sud → est → Le Palais).
// Le tracé de la carte relie ces points (approximation côtière du GR340).
export const points = [
  { id: 'le-palais', nom: 'Le Palais (Citadelle Vauban)', type: 'depart', lat: 47.3494, lng: -3.1547, eau: true, note: 'Port d’arrivée des ferries, capitale de l’île. Départ et arrivée de la boucle. Tous commerces.' },
  { id: 'sauzon', nom: 'Sauzon', type: 'village', lat: 47.3711, lng: -3.2218, eau: true, note: 'Joli port de pêche, côte nord (~14 km). Dernier vrai ravito avant la longue côte sauvage : fais le plein d’eau.' },
  { id: 'pointe-poulains', nom: 'Pointe des Poulains', type: 'pointe', lat: 47.385, lng: -3.247, eau: false, note: 'Pointe la plus au nord, reliée par un tombolo de sable submersible à marée haute. Ancien fort de Sarah Bernhardt.' },
  { id: 'phare-poulains', nom: 'Phare des Poulains', type: 'phare', lat: 47.3885, lng: -3.2518, eau: false, note: 'Petit phare blanc au bout de la presqu’île. Accès par le tombolo (à passer à marée basse).' },
  { id: 'apothicairerie', nom: 'Grotte de l’Apothicairerie', type: 'site', lat: 47.3626, lng: -3.2611, eau: false, note: 'Vaste grotte marine dans la falaise, côte nord-ouest. Hautes falaises spectaculaires.' },
  { id: 'donnant', nom: 'Plage de Donnant', type: 'plage', lat: 47.321, lng: -3.2296, eau: false, note: 'Grande plage sauvage plein ouest, spot de surf. Baignade dangereuse (courants).' },
  { id: 'port-coton', nom: 'Aiguilles de Port-Coton', type: 'site', lat: 47.3056, lng: -3.2403, eau: false, note: 'Aiguilles rocheuses peintes par Monet. LE point fort du parcours.' },
  { id: 'kervilahouen', nom: 'Kervilahouen / Grand Phare', type: 'ravito', lat: 47.3108, lng: -3.2271, eau: true, note: 'Hameau et grand phare (Bangor), près des Aiguilles. Petit détour vers l’intérieur pour recharger en eau.' },
  { id: 'herlin', nom: 'Plage d’Herlin', type: 'plage', lat: 47.296, lng: -3.148, eau: false, note: 'Plage sauvage au fond d’un aber, côte sud. Début de la section la plus dure.' },
  { id: 'bangor', nom: 'Bangor (village)', type: 'village', lat: 47.3158, lng: -3.1889, eau: true, offRoute: true, note: 'Bourg du centre-sud, à l’intérieur des terres (petit détour depuis le sentier). Commerces / eau.' },
  { id: 'port-andro', nom: 'Plage de Port Andro', type: 'plage', lat: 47.3007, lng: -3.0635, eau: false, note: 'Plage de la côte sauvage sud-est.' },
  { id: 'locmaria', nom: 'Locmaria (village)', type: 'village', lat: 47.2942, lng: -3.0833, eau: true, note: 'Bourg le plus au sud-est. Commerces (Spar, boulangerie) et gîte d’étape. Dernier ravito avant Le Palais.' },
  { id: 'pointe-kerdonis', nom: 'Pointe & Phare de Kerdonis', type: 'phare', lat: 47.31, lng: -3.0594, eau: false, note: 'Extrémité est de l’île. Phare au feu rouge (1879).' },
  { id: 'grands-sables', nom: 'Plage des Grands Sables', type: 'plage', lat: 47.307, lng: -3.072, eau: false, note: 'La plus longue plage de l’île (~2 km). Section de retour plus douce.' },
  { id: 'le-palais-retour', nom: 'Le Palais (arrivée)', type: 'depart', lat: 47.3494, lng: -3.1547, eau: true, note: 'Bouclage de la boucle, sous la citadelle. 🏆' },
]

export const segments = [
  { num: 1, nom: 'Le Palais → Sauzon', km: '~14 km', dplus: '~500 m', note: 'Côte nord, la plus douce et roulante. La section où tu COURS et prends de l’avance. Ravito à Sauzon.' },
  { num: 2, nom: 'Sauzon → Bangor / Port-Coton', km: '~27 km', dplus: '~950 m', note: 'La plus longue et la plus spectaculaire (Côte Sauvage : Poulains, Apothicairerie, Donnant, Aiguilles). Aucun point d’eau : pars chargé de Sauzon.' },
  { num: 3, nom: 'Bangor → Locmaria (via Herlin)', km: '~22 km', dplus: '~750 m', note: 'La plus exigeante : falaises les plus hautes, terrain rocailleux, descentes pentues. Très belle mais un calvaire par grand vent. Le « mur » est ici.' },
  { num: 4, nom: 'Locmaria → Le Palais', km: '~22 km', dplus: '~600 m', note: 'Retour par la côte est, plus doux. Kerdonis puis la longue plage des Grands Sables. Section pour finir en marche rapide.' },
]

export const logistique = {
  ferry: 'Quiberon (Port-Maria) → Le Palais avec BreizhGo Océane, 45-50 min, ~16 € l’aller à pied. Laisse la voiture au parking de Quiberon (l’emmener coûte 160-598 € l’AR). Réserve en été sur oceane.breizhgo.bzh. Dors au Palais la veille pour partir au lever du jour.',
  eau: 'AUCUN point d’eau sur le sentier côtier. Tu te ravitailles UNIQUEMENT dans les 4 bourgs (Le Palais, Sauzon, Bangor, Locmaria) + le hameau de Kervilahouen. Pars avec 1,5 à 2 L mini. Piège : le tronçon Sauzon → Locmaria est quasi désert → repars de Sauzon gourdes pleines.',
  balisage: 'Balisage GR blanc/rouge. Risque de se perdre faible (le sentier longe la côte en permanence). Mais certains tronçons s’effacent sous la végétation → emporte une trace GPS sur ta montre/téléphone. Le départ à la Citadelle est facile à rater.',
  saison: 'Praticable mai → octobre. Juin = idéal (météo + affluence). Vérifie le vent (Windguru) la veille.',
  marees: 'Cas à gérer : le tombolo de la Pointe des Poulains se réduit fortement à marée haute → cale le passage à marée basse/montante. Regarde l’horaire des marées du jour.',
  dangers: 'Côte Sud-Ouest = la plus dure (descentes raides répétées). Falaises exposées au vent (risque de déséquilibre). Grain breton possible → coupe-vent imper OBLIGATOIRE dans le sac. Bâtons à pointe INTERDITS depuis 2022 (embouts caoutchouc seulement). Baignade dangereuse à Donnant et Herlin.',
}

export const tips = [
  'Traite ce parcours comme un trail montagne de ~2800 m D+, PAS comme une balade plate. Piège n°1 : on se croit sur du plat, on part trop vite, la facture arrive aux 70 km.',
  'Le vrai mur arrive vers le km 70, pas avant. Garde une grosse réserve avant le km 50.',
  'Cours la côte nord (Le Palais → Sauzon → Poulains), roulante. Bascule en marche dès que c’est technique et rocailleux au sud-ouest : ça protège genoux, péroniers et hanches.',
  'La section la plus dure : Port-Coton → Herlin → Locmaria (falaises les plus hautes). Arrive-y avec de la marge dans les jambes.',
  'Descentes techniques : casse l’allure, surtout par temps humide. Ce sont les descentes courtes et raides répétées qui usent les articulations. Raccourcis la foulée, marche les descentes mouillées.',
  'EAU : aucun point d’eau sur le sentier. Recharge dans les 4 bourgs + Kervilahouen. Pars avec 1,5-2 L et repars de Sauzon gourdes pleines (long trou en eau ensuite).',
  'Choisis ton sens selon le vent du jour (Windguru) : vent dominant d’ouest. Il y a toujours un sens plus à l’abri.',
  'Bâtons à pointe INTERDITS depuis 2022. Mets des embouts caoutchouc si tu veux soulager les descentes.',
  'Veste imper-vent même par beau temps : grains soudains, pluie à l’horizontale, aucun abri sur les hautes falaises.',
  'Repère le départ (Citadelle Vauban) sur ta trace GPS : facile à rater, surtout si tu pars dans le noir.',
  'Mange/bois AVANT d’avoir faim/soif : ~200-250 kcal/h, gorgées régulières.',
  'Le tronçon le plus dur (Herlin → Locmaria) est aussi le plus beau : garde le mental avec les Aiguilles de Port-Coton et les Poulains en récompense.',
]

export const sources = [
  { title: 'FFRandonnée — GR340 tour de Belle-Île', url: 'https://www.ffrandonnee.fr/randonner/sentiers/gr-340-le-tour-de-belle-ile-en-mer' },
  { title: 'Ultra des Vagues — trace officielle (81 km / 1 936 m)', url: 'https://tracedetrail.fr/fr/trace/238342' },
  { title: 'Visorando — Le tour de Belle-Île GR340', url: 'https://www.visorando.com/randonnee-le-tour-de-belle-ile-en-mer-gr-r-340/' },
  { title: 'Office de tourisme — Belle-Île paradis du traileur', url: 'https://www.belle-ile.com/decouvrir/mes-envies-de-rencontres-avec-un-site-dexception/belle-ile-energisante-se-depasser/tout-savoir-sur-le-trail-a-belle-ile/belle-ile-paradis-du-traileur/' },
  { title: 'BreizhGo Océane — ferry Quiberon ↔ Le Palais', url: 'https://oceane.breizhgo.bzh/horaires/' },
  { title: 'La Vie Sauvage Rando — guide complet GR340', url: 'https://www.laviesauvage-rando.com/fr/actualites/83-tour-belle-ile-en-mer-guide-complet' },
]
