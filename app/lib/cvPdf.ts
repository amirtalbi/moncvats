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
    ensureSpace(30)
    doc.setFont('helvetica', 'bold')
    doc.setFontSize(10)
    doc.setTextColor(17, 24, 39)
    doc.text(title.toUpperCase(), MARGIN, y)
    y += 4
    doc.setDrawColor(17, 24, 39)
    doc.setLineWidth(0.7)
    doc.line(MARGIN, y, PAGE_WIDTH - MARGIN, y)
    y += 10
  }

  const paragraph = (text: string, size = 9.5, indent = 0) => {
    if (!text) return
    doc.setFont('helvetica', 'normal')
    doc.setFontSize(size)
    const lines = doc.splitTextToSize(text, CONTENT_WIDTH - indent) as string[]
    for (const line of lines) {
      ensureSpace(size + 3)
      if (overflow) return
      doc.text(line, MARGIN + indent, y)
      y += size + 3
    }
  }

  const bullet = (text: string) => {
    if (!text) return
    doc.setFont('helvetica', 'normal')
    doc.setFontSize(9)
    const lines = doc.splitTextToSize(text, CONTENT_WIDTH - 12) as string[]
    lines.forEach((line, index) => {
      ensureSpace(12)
      if (overflow) return
      if (index === 0) doc.text('•', MARGIN + 2, y)
      doc.text(line, MARGIN + 12, y)
      y += 12
    })
    y += 1
  }

  // ----- En-tete : informations de contact dans le corps (contrainte ATS) -----
  const fullName = [cv.profil.prenom, cv.profil.nom].filter(Boolean).join(' ')
  doc.setFont('helvetica', 'bold')
  doc.setFontSize(17)
  doc.setTextColor(17, 24, 39)
  doc.text(fullName.toUpperCase() || 'VOTRE NOM', MARGIN, y)
  y += 16

  if (cv.profil.titre) {
    doc.setFont('helvetica', 'normal')
    doc.setFontSize(11)
    doc.text(cv.profil.titre, MARGIN, y)
    y += 14
  }

  const contactBits = [
    cv.profil.email,
    cv.profil.telephone,
    cv.profil.ville
  ].filter(Boolean)
  if (contactBits.length > 0) {
    doc.setFontSize(9)
    doc.setTextColor(55, 65, 81)
    doc.text(contactBits.join('  |  '), MARGIN, y)
    y += 12
  }

  for (const lien of cv.profil.liens) {
    if (!lien.url) continue
    doc.setFontSize(9)
    doc.setTextColor(55, 65, 81)
    const label = lien.label ? `${lien.label} : ` : ''
    doc.text(`${label}${lien.url}`, MARGIN, y)
    y += 12
  }
  y += 4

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
      doc.setFont('helvetica', 'bold')
      doc.setFontSize(10.5)
      doc.setTextColor(17, 24, 39)
      doc.text(experience.poste || 'Poste', MARGIN, y)
      y += 12

      const sub = [experience.entreprise, formatPeriode(experience.debut, experience.fin)]
        .filter(Boolean)
        .join('  |  ')
      if (sub) {
        doc.setFont('helvetica', 'italic')
        doc.setFontSize(9)
        doc.setTextColor(55, 65, 81)
        doc.text(sub, MARGIN, y)
        y += 13
      }

      const missions = experience.missions.filter(
        (m) => selection.inclus.missions.includes(m.id)
      )
      for (const mission of missions) bullet(mission.texte)
      y += 4
    }
  }

  // ----- Formation -----
  if (cv.formations.length > 0) {
    sectionTitle('Formation')
    for (const formation of cv.formations) {
      ensureSpace(30)
      if (overflow) break
      doc.setFont('helvetica', 'bold')
      doc.setFontSize(9.5)
      doc.setTextColor(17, 24, 39)
      doc.text(formation.etablissement || 'Etablissement', MARGIN, y)
      y += 11
      if (formation.diplome) {
        doc.setFont('helvetica', 'normal')
        doc.text(formation.diplome, MARGIN, y)
        y += 11
      }
      const periode = formatPeriode(formation.debut, formation.fin)
      if (periode) {
        doc.setFontSize(9)
        doc.setTextColor(55, 65, 81)
        doc.text(periode, MARGIN, y)
        y += 12
      }
      y += 3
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
      doc.setFontSize(9)
      doc.setTextColor(17, 24, 39)
      doc.text(`${categorie} :`, MARGIN, y)
      doc.setFont('helvetica', 'normal')
      const lines = doc.splitTextToSize(noms.join(', '), CONTENT_WIDTH - 20) as string[]
      lines.forEach((line, index) => {
        ensureSpace(12)
        if (overflow) return
        doc.text(line, MARGIN + (index === 0 ? 60 : 0), y)
        y += 11
      })
      y += 2
    }
  }

  const filename = pdfFilename(cv.profil.prenom, cv.profil.nom, cv.profil.titre)
  return { doc, pages, overflow, filename }
}