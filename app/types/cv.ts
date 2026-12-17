/** Modèle de données localStorage (cf. cahier des charges §6). */

export interface LienProfil {
  label: string
  url: string
}

export interface Profil {
  prenom: string
  nom: string
  titre: string
  /** Texte court du bloc « Profil » du CV. */
  texte: string
  email: string
  telephone: string
  ville: string
  liens: LienProfil[]
}

export interface Mission {
  id: string
  texte: string
  tags: string[]
}

export interface Experience {
  id: string
  entreprise: string
  poste: string
  debut: string // format AAAA-MM (saisie) — rendu MM/AAAA
  fin: string // format AAAA-MM, vide = "aujourd'hui"
  missions: Mission[]
  tags: string[]
}

export interface Formation {
  id: string
  etablissement: string
  diplome: string
  debut: string
  fin: string
}

export interface Competence {
  id: string
  nom: string
  categorie: string
  tags: string[]
}

export interface CvData {
  version: number
  profil: Profil
  experiences: Experience[]
  formations: Formation[]
  competences: Competence[]
}

export interface SelectionOffre {
  offreTexte: string
  inclus: {
    experiences: string[]
    missions: string[]
    competences: string[]
  }
}

export interface KeywordResult {
  mot: string
  trouve: boolean
  couvert: boolean
}