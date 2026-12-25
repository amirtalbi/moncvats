import { jsPDF } from 'jspdf'
import { formatDate, formatPeriode } from '~/utils/dates'
import { pdfFilename } from '~/utils/text'
import type { CvData, SelectionOffre } from '~/types/cv'

/**
 * F4 — export PDF cote client, texte reel selectionnable (CA1/CA2).
 * Mise en page ATS stricte : une colonne, sections standards, puces simples.
 * Police standard Helvetica (equivalent Arial), aucune image.
 */

const PAGE_WIDTH = 595.28 // A4 portrait, points
const PAGE_HEIGHT = 841.89
const MARGIN = 42
const CONTENT_WIDTH = PAGE_WIDTH - MARGIN * 2
const MAX_PAGES = 2 // CA3 : deux pages maximum

const ACCENT: [number, number, number] = [4, 120, 87] // emerald-700 (marque)
const INK: [number, number, number] = [17, 24, 39]
const MUTED: [number, number, number] = [75, 85, 99]
const RULE: [number, number, number] = [209, 213, 219]

export interface CvPdfResult {
  doc: jsPDF
  pages: number
  /** Vrai si le contenu depassait la limite de 2 pages (avertissement UI). */
  overflow: boolean
  filename: string
}

export function buildCvPdf(cv: CvData, selection: SelectionOffre): CvPdfResult {
  const doc = new jsPDF({ unit: 'pt', format: 'a4' })
  doc.setFont('helvetica', 'normal')

  let y = MARGIN
  let pages = 1
  let overflow = false

  const ensureSpace = (needed: number) => {
    if (y + needed > PAGE_HEIGHT - MARGIN) {
      if (pages >= MAX_PAGES) {
        overflow = true
        return false
      }
      doc.addPage()
      pages += 1
      y = MARGIN
    }
    return true
  }

  const sectionTitle = (title: string) => {
    ensureSpace(40)
    doc.setFont('helvetica', 'bold')
    doc.setFontSize(14)
    doc.setTextColor(...ACCENT)
    doc.text(title.toUpperCase(), MARGIN, y)
    y += 6
    doc.setDrawColor(...RULE)
    doc.setLineWidth(0.7)
    doc.line(MARGIN, y, PAGE_WIDTH - MARGIN, y)
    y += 14
  }

  const paragraph = (text: string, size = 10.5, indent = 0) => {
    if (!text) return
    doc.setFont('helvetica', 'normal')
    doc.setFontSize(size)
    const lines = doc.splitTextToSize(text, CONTENT_WIDTH - indent) as string[]
    for (const line of lines) {
      ensureSpace(size + 4)
      if (overflow) return
      doc.text(line, MARGIN + indent, y)
      y += size + 4
    }
  }

  const bullet = (text: string) => {
    if (!text) return
    doc.setFont('helvetica', 'normal')
    doc.setFontSize(10)
    const lines = doc.splitTextToSize(text, CONTENT_WIDTH - 14) as string[]
    lines.forEach((line, index) => {
      ensureSpace(13)
      if (overflow) return
      if (index === 0) {
        doc.setTextColor(...ACCENT)
        doc.text('•', MARGIN + 2, y)
        doc.setTextColor(...INK)
      }
      doc.text(line, MARGIN + 14, y)
      y += 13
    })
    y += 2
  }

  // Ligne stylée avec retour à la ligne : évite le débordement à droite pour
  // les valeurs longues (titre, email, URL, poste, etablissement…).
  const wrappedLine = (
    text: string,
    opts: { size?: number; bold?: boolean; italic?: boolean; color?: [number, number, number] } = {}
  ) => {
    if (!text) return
    const { size = 10.5, bold = false, italic = false, color = INK } = opts
    doc.setFont('helvetica', italic ? 'italic' : bold ? 'bold' : 'normal')
    doc.setFontSize(size)
    doc.setTextColor(color[0], color[1], color[2])
    const lines = doc.splitTextToSize(text, CONTENT_WIDTH) as string[]
    for (const l of lines) {
      ensureSpace(size + 4)
      if (overflow) return
      doc.text(l, MARGIN, y)
      y += size + 4
    }
  }

  // ----- En-tete : informations de contact dans le corps (contrainte ATS) -----
  const fullName = [cv.profil.prenom, cv.profil.nom].filter(Boolean).join(' ')
  doc.setFont('helvetica', 'bold')
  doc.setFontSize(24)
  doc.setTextColor(...INK)
  doc.text(fullName.toUpperCase() || 'VOTRE NOM', MARGIN, y)
  y += 28

  if (cv.profil.titre) {
    wrappedLine(cv.profil.titre.toUpperCase(), { size: 12, bold: true, color: ACCENT })
  }

  const contactBits = [
    cv.profil.email,
    cv.profil.telephone,
    cv.profil.ville
  ].filter(Boolean)
  if (contactBits.length > 0) {
    wrappedLine(contactBits.join('  |  '), { size: 10.5, color: MUTED })
  }

  for (const lien of cv.profil.liens) {
    if (!lien.url) continue
    const label = lien.label ? `${lien.label} : ` : ''
    wrappedLine(`${label}${lien.url}`, { size: 10.5, color: MUTED })
  }

  // Filet d'accent sous l'en-tete : separation visuelle claire.
  y += 10
  doc.setDrawColor(...ACCENT)
  doc.setLineWidth(2)
  doc.line(MARGIN, y, PAGE_WIDTH - MARGIN, y)
  y += 16

  // ----- Profil -----
  if (cv.profil.texte) {
    sectionTitle('Profil')
    paragraph(cv.profil.texte)
    y += 4
  }

  // ----- Experiences professionnelles -----
  const selectedExperiences = cv.experiences.filter(
    (e) => selection.inclus.experiences.includes(e.id)
  )
  if (selectedExperiences.length > 0) {
    sectionTitle('Expériences professionnelles')
    for (const experience of selectedExperiences) {
      ensureSpace(40)
      if (overflow) break
      wrappedLine(experience.poste || 'Poste', { size: 12, bold: true })

      const sub = [experience.entreprise, formatPeriode(experience.debut, experience.fin)]
        .filter(Boolean)
        .join('  |  ')
      if (sub) {
        wrappedLine(sub, { size: 10.5, italic: true, color: MUTED })
      }

      const missions = experience.missions.filter(
        (m) => selection.inclus.missions.includes(m.id)
      )
      for (const mission of missions) bullet(mission.texte)
      y += 6
    }
  }

  // ----- Formation -----
  if (cv.formations.length > 0) {
    sectionTitle('Formation')
    for (const formation of cv.formations) {
      ensureSpace(30)
      if (overflow) break
      wrappedLine(formation.etablissement || 'Etablissement', { size: 12, bold: true })
      if (formation.diplome) {
        wrappedLine(formation.diplome, { size: 10.5 })
      }
      const periode = formatPeriode(formation.debut, formation.fin)
      if (periode) {
        wrappedLine(periode, { size: 10.5, color: MUTED })
      }
      y += 5
    }
  }

  // ----- Competences (groupes par categorie, texte simple) -----
  const selectedCompetences = cv.competences.filter(
    (c) => selection.inclus.competences.includes(c.id)
  )
  if (selectedCompetences.length > 0) {
    sectionTitle('Compétences')
    const categories = new Map<string, string[]>()
    for (const competence of selectedCompetences) {
      const key = competence.categorie || 'Competences'
      const bucket = categories.get(key) ?? []
      bucket.push(competence.nom)
      categories.set(key, bucket)
    }
    for (const [categorie, noms] of categories) {
      ensureSpace(14)
      if (overflow) break
      doc.setFont('helvetica', 'bold')
      doc.setFontSize(10.5)
      doc.setTextColor(...INK)
      const label = `${categorie} :`
      doc.text(label, MARGIN, y)
      // Indent = largeur reelle du libelle (+ marge) : evite le chevauchement
      // libelle / premiere valeur sur la meme ligne.
      const indent = doc.getTextDimensions(label, { fontSize: 10.5 }).w + 6
      doc.setFont('helvetica', 'normal')
      const lines = doc.splitTextToSize(noms.join(', '), CONTENT_WIDTH - indent) as string[]
      lines.forEach((line) => {
        ensureSpace(13)
        if (overflow) return
        doc.text(line, MARGIN + indent, y)
        y += 13
      })
      y += 3
    }
  }

  const filename = pdfFilename(cv.profil.prenom, cv.profil.nom, cv.profil.titre)
  return { doc, pages, overflow, filename }
}