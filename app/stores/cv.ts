import { defineStore } from 'pinia'
import { emptyCv, sampleCv } from '~/data/seed'
import { uid } from '~/utils/ids'
import type {
  CvData,
  Competence,
  Experience,
  Formation,
  Mission,
  Profil,
  SelectionOffre
} from '~/types/cv'

const BASE_KEY = 'cv-ats:base'
const SELECTION_KEY = 'cv-ats:selection'
const VERSION = 1

function emptySelection(): SelectionOffre {
  return {
    offreTexte: '',
    inclus: { experiences: [], missions: [], competences: [] }
  }
}

function isCvData(value: unknown): value is CvData {
  if (!value || typeof value !== 'object') return false
  const v = value as Partial<CvData>
  return (
    typeof v.version === 'number' &&
    !!v.profil &&
    Array.isArray(v.experiences) &&
    Array.isArray(v.formations) &&
    Array.isArray(v.competences)
  )
}

export const useCvStore = defineStore('cv', {
  state: () => ({
    cv: emptyCv(),
    selection: emptySelection(),
    ready: false
  }),

  getters: {
    /** Tous les ids existants, pour synchroniser la sélection. */
    allExperienceIds(state): string[] {
      return state.cv.experiences.map((e) => e.id)
    },
    allMissionIds(state): string[] {
      return state.cv.experiences.flatMap((e) => e.missions.map((m) => m.id))
    },
    allCompetenceIds(state): string[] {
      return state.cv.competences.map((c) => c.id)
    }
  },

  actions: {
    /** Charge localStorage (F5 / CA4). Appele au montage de l'editeur. */
    init() {
      if (typeof window === 'undefined') return
      try {
        const rawBase = window.localStorage.getItem(BASE_KEY)
        if (rawBase) {
          const parsed: unknown = JSON.parse(rawBase)
          if (isCvData(parsed)) this.cv = parsed
        }
        const rawSelection = window.localStorage.getItem(SELECTION_KEY)
        if (rawSelection) {
          const parsed: unknown = JSON.parse(rawSelection)
          if (parsed && typeof parsed === 'object') {
            const selection = parsed as SelectionOffre
            if (selection.inclus && typeof selection.offreTexte === 'string') {
              this.selection = selection
            }
          }
        }
      } catch {
        // localStorage indisponible ou corrompu : on repart de la base vide.
      }
      // Pas de syncSelection() ici : la selection persistee (exclusions
      // utilisateur) doit survivre au rechargement (CA4). Les nouveaux
      // elements sont ajoutes a la selection par les actions add*.
      this.ready = true
    },

    /** Persistance automatique (sauvegarde locale, F5). */
    persist() {
      if (typeof window === 'undefined') return
      try {
        window.localStorage.setItem(BASE_KEY, JSON.stringify(this.cv))
        window.localStorage.setItem(SELECTION_KEY, JSON.stringify(this.selection))
      } catch {
        // Quota atteint ou mode prive : l'app continue en memoire.
      }
    },

    /** Ajoute aux ids selectionnes tout element jamais exclu explicitement :
     * par defaut, tout est inclus (comportement attendu au demarrage). */
    syncSelection() {
      const inclus = this.selection.inclus
      inclus.experiences = this.allExperienceIds
      inclus.missions = this.allMissionIds
      inclus.competences = this.allCompetenceIds
    },

    selectAll() {
      this.selection.inclus.experiences = this.allExperienceIds
      this.selection.inclus.missions = this.allMissionIds
      this.selection.inclus.competences = this.allCompetenceIds
    },

    toggleExperience(id: string) {
      const list = this.selection.inclus.experiences
      const index = list.indexOf(id)
      if (index >= 0) list.splice(index, 1)
      else list.push(id)
    },

    toggleMission(id: string) {
      const list = this.selection.inclus.missions
      const index = list.indexOf(id)
      if (index >= 0) list.splice(index, 1)
      else list.push(id)
    },

    toggleCompetence(id: string) {
      const list = this.selection.inclus.competences
      const index = list.indexOf(id)
      if (index >= 0) list.splice(index, 1)
      else list.push(id)
    },

    setOffreTexte(texte: string) {
      this.selection.offreTexte = texte
    },

    // --- Profil ---
    updateProfil(patch: Partial<Profil>) {
      Object.assign(this.cv.profil, patch)
    },

    addLien() {
      this.cv.profil.liens.push({ label: '', url: '' })
    },

    removeLien(index: number) {
      this.cv.profil.liens.splice(index, 1)
    },

    // --- Experiences ---
    addExperience() {
      const experience: Experience = {
        id: uid('exp'),
        entreprise: '',
        poste: '',
        debut: '',
        fin: '',
        missions: [],
        tags: []
      }
      this.cv.experiences.unshift(experience)
      this.selection.inclus.experiences.unshift(experience.id)
    },

    removeExperience(id: string) {
      this.cv.experiences = this.cv.experiences.filter((e) => e.id !== id)
      this.selection.inclus.experiences = this.selection.inclus.experiences.filter(
        (m) => m !== id
      )
      const missionIds = this.cv.experiences
        .filter((e) => e.id === id)
        .flatMap((e) => e.missions.map((m) => m.id))
      this.selection.inclus.missions = this.selection.inclus.missions.filter(
        (m) => !missionIds.includes(m)
      )
    },

    addMission(experienceId: string) {
      const experience = this.cv.experiences.find((e) => e.id === experienceId)
      if (!experience) return
      const mission: Mission = { id: uid('m'), texte: '', tags: [] }
      experience.missions.push(mission)
      this.selection.inclus.missions.push(mission.id)
    },

    removeMission(experienceId: string, missionId: string) {
      const experience = this.cv.experiences.find((e) => e.id === experienceId)
      if (!experience) return
      experience.missions = experience.missions.filter((m) => m.id !== missionId)
      this.selection.inclus.missions = this.selection.inclus.missions.filter(
        (m) => m !== missionId
      )
    },

    // --- Formations ---
    addFormation() {
      const formation: Formation = {
        id: uid('form'),
        etablissement: '',
        diplome: '',
        debut: '',
        fin: ''
      }
      this.cv.formations.unshift(formation)
    },

    removeFormation(id: string) {
      this.cv.formations = this.cv.formations.filter((f) => f.id !== id)
    },

    // --- Competences ---
    addCompetence() {
      const competence: Competence = {
        id: uid('c'),
        nom: '',
        categorie: '',
        tags: []
      }
      this.cv.competences.push(competence)
      this.selection.inclus.competences.push(competence.id)
    },

    removeCompetence(id: string) {
      this.cv.competences = this.cv.competences.filter((c) => c.id !== id)
      this.selection.inclus.competences = this.selection.inclus.competences.filter(
        (c) => c !== id
      )
    },

    // --- Exemple / reset ---
    loadSample() {
      this.cv = sampleCv()
      this.syncSelection()
      this.persist()
    },

    resetAll() {
      this.cv = emptyCv()
      this.selection = emptySelection()
      this.persist()
    },

    // --- Import / export JSON (F5 / CA5) ---
    exportJson(): string {
      return JSON.stringify({ version: VERSION, ...this.cv }, null, 2)
    },

    importJson(raw: string): { ok: boolean; error?: string } {
      try {
        const parsed: unknown = JSON.parse(raw)
        if (!isCvData(parsed)) {
          return { ok: false, error: 'Fichier JSON invalide : structure de base CV attendue.' }
        }
        this.cv = {
          version: VERSION,
          profil: { liens: [], ...parsed.profil },
          experiences: parsed.experiences,
          formations: parsed.formations,
          competences: parsed.competences
        }
        this.syncSelection()
        this.persist()
        return { ok: true }
      } catch {
        return { ok: false, error: 'JSON illisible.' }
      }
    }
  }
})

