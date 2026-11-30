/**
 * Catalogue métier du SynchroNat Découverte.
 *
 * Les documents FFN restent la source de référence. Ce fichier ne contient
 * que les informations nécessaires à l'interface et au séquençage du jeu :
 * noms, ordre, tenue, décor et critères de repérage. Les animations seront
 * branchées progressivement sur ces tâches sans modifier la base des poses.
 */

export type DiscoveryEventId = 'parcours-a-sec' | 'propulsion-technique' | 'figures-imposees'

export type DrylandTask = {
  number: number
  name: string
  fundamental: boolean
  safety?: boolean
  counts?: string
}

export type PropulsionCourse = {
  number: 1 | 2
  distance: '25 m'
  segments: string[]
  fundamentals: string[]
}

export type CompulsoryFigure = {
  id: string
  name: string
  start: string
  end: string
  fundamentals: string[]
}

export const DISCOVERY_EVENTS: Record<DiscoveryEventId, {
  id: DiscoveryEventId
  title: string
  subtitle: string
  venue: 'sol' | 'eau'
  outfit: string
  description: string
  globalEvaluation: string[]
}> = {
  'parcours-a-sec': {
    id: 'parcours-a-sec',
    title: 'Parcours à sec',
    subtitle: '22 tâches · 5 fondamentales',
    venue: 'sol',
    outfit: 'Legging noir et tee-shirt blanc, cheveux attachés',
    description: 'Parcours au rythme rapide, avec transitions, éléments gymniques et positions de natation artistique.',
    globalEvaluation: ['Tonicité et maintien corporel', 'Vitesse et prolongement des mouvements', 'Coordination', 'Souplesse', 'Présence'],
  },
  'propulsion-technique': {
    id: 'propulsion-technique',
    title: 'Propulsion technique',
    subtitle: '2 parcours de 25 m · 4 déplacements de 6,25 m',
    venue: 'eau',
    outfit: 'Maillot noir, bonnet blanc, lunettes autorisées',
    description: 'Déplacements continus, parallèles au mur, avec contrôle de la trajectoire et maintien de la hauteur.',
    globalEvaluation: ['Efficacité et régularité des propulsions', 'Trajectoire parallèle au mur', 'Étirement et tonicité', 'Hauteur générale et précision'],
  },
  'figures-imposees': {
    id: 'figures-imposees',
    title: 'Figures imposées',
    subtitle: '4 figures obligatoires',
    venue: 'eau',
    outfit: 'Maillot noir, bonnet blanc, lunettes autorisées',
    description: 'Positions de début et de fin, exactitude du dessin, contrôle, hauteur, stabilité et mouvement uniforme.',
    globalEvaluation: ['Exactitude des positions', 'Extension et hauteur', 'Stabilité et précision', 'Mouvement uniforme'],
  },
}

export const DRYLAND_TASKS: DrylandTask[] = [
  { number: 1, name: 'Trépied', fundamental: true, safety: true, counts: '3 secondes minimum' },
  { number: 2, name: 'Roulade avant', fundamental: false, safety: true },
  { number: 3, name: 'Marche « poule »', fundamental: false },
  { number: 4, name: 'Position carpée', fundamental: true },
  { number: 5, name: 'Fermeture tronc-jambes', fundamental: false },
  { number: 6, name: 'Ouverture faciale', fundamental: false },
  { number: 7, name: 'Saut vertical', fundamental: false },
  { number: 8, name: 'Posture de l’arbre', fundamental: true },
  { number: 9, name: 'Marche tendue sur demi-pointes', fundamental: false },
  { number: 10, name: 'Levé/baissé rapide sur demi-pointes', fundamental: false },
  { number: 11, name: 'Roue', fundamental: false, safety: true },
  { number: 12, name: 'Pré-pont', fundamental: false },
  { number: 13, name: 'Ballet leg', fundamental: true, counts: '3 passages avec jambe tendue à la verticale' },
  { number: 14, name: 'Décollement des fesses', fundamental: false, counts: '4 répétitions' },
  { number: 15, name: 'Battements enchaînés', fundamental: false },
  { number: 16, name: 'Équilibre fessier', fundamental: true, counts: '4 comptes' },
  { number: 17, name: 'Gainage costal', fundamental: false },
  { number: 18, name: 'Gainage ventral', fundamental: false },
  { number: 19, name: 'Grand écart gauche', fundamental: false },
  { number: 20, name: 'Grand écart droit', fundamental: false },
  { number: 21, name: 'Pas libres avec mouvements de bras', fundamental: false },
  { number: 22, name: 'Position libre de fin', fundamental: false, counts: '3 secondes' },
]

export const PROPULSION_COURSES: PropulsionCourse[] = [
  {
    number: 1,
    distance: '25 m',
    segments: ['Canoë — 6,25 m', 'Rétropédalage costal — 6,25 m', 'Torpille dorsale par la tête — 6,25 m', 'Godille par la tête — 6,25 m'],
    fundamentals: ['Rétropédalage costal', 'Godille tête'],
  },
  {
    number: 2,
    distance: '25 m',
    segments: ['Rétropédalage costal — 6,25 m', 'Moulin à eau — 6,25 m', 'Godille par les pieds — 6,25 m', 'Torpille dorsale par les pieds — 6,25 m'],
    fundamentals: ['Rétropédalage costal', 'Godille pieds'],
  },
]

export const COMPULSORY_FIGURES: CompulsoryFigure[] = [
  {
    id: 'ballet-leg',
    name: 'Prise de ballet leg',
    start: 'Position allongée sur le dos, une jambe à la surface',
    end: 'Jambe tendue en position ballet leg',
    fundamentals: ['Cuisse verticale en position voilier', 'Jambe tendue verticale en ballet leg'],
  },
  {
    id: 'vertical-ankles',
    name: 'Rassemblé vertical aux chevilles',
    start: 'Position grand écart',
    end: 'Position verticale aux chevilles',
    fundamentals: ['Alignement corps, tête, hanches et pieds', 'Corps perpendiculaire à la surface de l’eau'],
  },
  {
    id: 'front-pike',
    name: 'Prise de position carpée avant',
    start: 'Position allongée sur le ventre',
    end: 'Position carpée avant',
    fundamentals: ['Visage placé dans l’eau pendant le mouvement', 'Tête à la marque rouge'],
  },
  {
    id: 'front-walkout',
    name: 'Sortie promenade avant',
    start: 'Position grand écart',
    end: 'Position dorsale cambrée',
    fundamentals: ['Jambes en extension et pieds en surface', 'Déplacement continu'],
  },
]
