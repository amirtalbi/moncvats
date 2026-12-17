import { computed } from 'vue'
import { KEYWORD_VOCABULARY, SYNONYM_GROUPS } from '~/data/keyword-vocabulary'
import { normalize } from '~/utils/text'
import type { CvData } from '~/types/cv'

export interface OfferKeyword {
  /** Terme du vocabulaire trouvé dans l'offre. */
  mot: string
  /** Vrai si la base CV le couvre déjà (tag, compétence ou synonyme). */
  couvert: boolean
}

export interface KeywordAnalysis {
  /** Mots-clés détectés dans l'offre, avec état de couverture. */
  offerKeywords: OfferKeyword[]
  /** Mots-clés de la base absents de l'offre (utile pour cibler d'autres offres). */
  baseOnlyKeywords: string[]
  /** Score de couverture : % de mots-clés de l'offre déjà couverts par la base. */
  coverage: number
}

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

/** Ensemble de tous les tags de la base (compétences, expériences, missions). */
export function collectBaseTags(cv: CvData): Set<string> {
  const tags = new Set<string>()
  for (const competence of cv.competences) {
    tags.add(normalize(competence.nom))
    for (const tag of competence.tags) tags.add(normalize(tag))
  }
  for (const experience of cv.experiences) {
    for (const tag of experience.tags) tags.add(normalize(tag))
    for (const mission of experience.missions) {
      for (const tag of mission.tags) tags.add(normalize(tag))
      // Les missions sont aussi fouillées comme texte (mots-clés implicites).
      const text = normalize(mission.texte)
      for (const keyword of KEYWORD_VOCABULARY) {
        if (text.includes(normalize(keyword))) tags.add(normalize(keyword))
      }
    }
  }
  return tags
}

function isCovered(term: string, baseTags: Set<string>): boolean {
  const normalized = normalize(term)
  if (baseTags.has(normalized)) return true
  for (const group of SYNONYM_GROUPS) {
    const normalizedGroup = group.map(normalize)
    if (normalizedGroup.includes(normalized)) {
      if (normalizedGroup.some((member) => baseTags.has(member))) return true
    }
  }
  return false
}

/**
 * F2 — extraction simple des mots-clés d'une offre :
 * présence de chaque terme du vocabulaire dans le texte collé (sans IA).
 */
export function analyzeOffer(offerText: string, cv: CvData): KeywordAnalysis {
  const text = ` ${normalize(offerText)} `
  const baseTags = collectBaseTags(cv)
  const offerKeywords: OfferKeyword[] = []

  // Bord : debut/espace avant, pas de caractere alphanumerique apres
  // (gere la ponctuation : "TypeScript." -> detecte).
  const boundary = (term: string) => new RegExp(`(^| )${escapeRegExp(term)}(?![a-z0-9])`)

  for (const keyword of KEYWORD_VOCABULARY) {
    const normalized = normalize(keyword)
    if (!normalized) continue
    if (boundary(normalized).test(text)) {
      offerKeywords.push({ mot: keyword, couvert: isCovered(keyword, baseTags) })
    }
  }

  const baseOnlyKeywords = [...baseTags].filter((tag) => {
    if (!tag || tag.length < 2) return false
    return !boundary(tag).test(text)
  })

  const covered = offerKeywords.filter((k) => k.couvert).length
  const coverage = offerKeywords.length === 0 ? 0 : Math.round((covered / offerKeywords.length) * 100)

  return { offerKeywords, baseOnlyKeywords, coverage }
}

/** Composable réactif pour l'éditeur. */
export function useKeywordAnalysis(offerText: () => string, cv: () => CvData) {
  return computed<KeywordAnalysis>(() => analyzeOffer(offerText(), cv()))
}