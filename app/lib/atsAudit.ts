/**
 * Audit « comme un ATS le lit » — 100 % côté client, sans IA ni envoi serveur.
 * Analyse un CV collé (structure, coordonnées, dates, longueur) et, optionnellement,
 * la couverture des mots-clés d'une offre.
 */
import { KEYWORD_VOCABULARY } from '~/data/keyword-vocabulary'
import { normalize } from '~/utils/text'

export type Level = 'ok' | 'warn' | 'fail'

export interface AuditCheck {
  id: string
  label: string
  level: Level
  message: string
}

export interface AuditKeyword {
  mot: string
  present: boolean
}

export interface AuditResult {
  score: number
  checks: AuditCheck[]
  keywords: AuditKeyword[]
  coverage: number | null
}

const EMAIL = /\b[\w.+-]+@[\w-]+\.[\w.-]+\b/
const PHONE = /(?:\+33|0)\s*(?:1[45]|2|3|4|5|6|7|9)(?:[\s.-]?\d{2}){4}/
const DATE_MMYYYY = /\b(0[1-9]|1[0-2])\/(20\d{2})\b/
const DATE_ISO = /\b(20\d{2})[-/](0[1-9]|1[0-2])\b/

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

export function auditCv(cvText: string, offerText = ''): AuditResult {
  const raw = cvText ?? ''
  const norm = ` ${normalize(raw)} `
  const words = raw.trim().split(/\s+/).filter(Boolean).length
  const checks: AuditCheck[] = []

  checks.push(
    EMAIL.test(raw)
      ? { id: 'email', label: 'Coordonnées e-mail', level: 'ok', message: 'Une adresse e-mail est détectable.' }
      : { id: 'email', label: 'Coordonnées e-mail', level: 'fail', message: "Ajoutez votre e-mail : recruteurs et ATS doivent pouvoir vous joindre." }
  )

  checks.push(
    PHONE.test(raw)
      ? { id: 'tel', label: 'Téléphone', level: 'ok', message: 'Un numéro de téléphone est détectable.' }
      : { id: 'tel', label: 'Téléphone', level: 'warn', message: 'Ajoutez un téléphone pour faciliter le contact.' }
  )

  const hasExp = norm.includes('experience') || norm.includes('parcours professionnel')
  const hasForm = norm.includes('formation')
  const hasComp = norm.includes('competence') || norm.includes('savoir-faire') || norm.includes('skills')
  const sections = [hasExp, hasForm, hasComp].filter(Boolean).length
  checks.push(
    sections >= 2
      ? { id: 'sections', label: 'Sections standards', level: 'ok', message: 'Expérience / formation / compétences repérées.' }
      : { id: 'sections', label: 'Sections standards', level: 'warn', message: 'Utilisez des titres standards : Expérience, Formation, Compétences.' }
  )

  checks.push(
    DATE_MMYYYY.test(raw) || DATE_ISO.test(raw)
      ? { id: 'dates', label: 'Dates au format lisible', level: 'ok', message: 'Des dates MM/AAAA ou AAAA-MM sont présentes.' }
      : { id: 'dates', label: 'Dates au format lisible', level: 'warn', message: 'Indiquez des dates MM/AAAA pour que les filtres comparent vos périodes.' }
  )

  checks.push(
    words >= 150 && words <= 900
      ? { id: 'longueur', label: 'Longueur', level: 'ok', message: `${words} mots : un contenu lisible pour les parseurs.` }
      : {
          id: 'longueur',
          label: 'Longueur',
          level: 'warn',
          message:
            words < 150
              ? `Trop court (${words} mots) : détaillez missions et résultats.`
              : `Trop long (${words} mots) : les ATS tronquent au-delà de deux pages.`
        }
  )

  let keywords: AuditKeyword[] = []
  let coverage: number | null = null

  if (offerText && offerText.trim()) {
    const offer = ` ${normalize(offerText)} `
    const boundary = (term: string) => new RegExp(`(^| )${escapeRegExp(term)}(?![a-z0-9])`)
    const found = KEYWORD_VOCABULARY.map((k) => normalize(k)).filter((t) => t && boundary(t).test(offer))
    keywords = found.map((t) => ({ mot: t, present: boundary(t).test(norm) }))
    const presentCount = keywords.filter((k) => k.present).length
    coverage = found.length ? Math.round((presentCount / found.length) * 100) : null

    if (coverage !== null) {
      checks.push(
        coverage >= 70
          ? { id: 'mots', label: "Mots-clés de l'offre", level: 'ok', message: `${coverage}% des mots-clés de l'offre sont présents dans votre CV.` }
          : coverage >= 40
            ? { id: 'mots', label: "Mots-clés de l'offre", level: 'warn', message: `${coverage}% couverts : ajoutez les termes manquants de l'offre.` }
            : { id: 'mots', label: "Mots-clés de l'offre", level: 'fail', message: `Seulement ${coverage}% des mots-clés de l'offre sont présents.` }
      )
    }
  }

  const score = Math.round(
    (checks.reduce((acc, c) => acc + (c.level === 'ok' ? 1 : c.level === 'warn' ? 0.5 : 0), 0) / checks.length) * 100
  )

  return { score, checks, keywords, coverage }
}