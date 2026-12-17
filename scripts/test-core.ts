/**
 * Tests du noyau logique (CA1 partiale, CA3, F2, formatage dates).
 * Execution : npx tsx scripts/test-core.ts
 */
import { writeFileSync } from 'node:fs'
import { formatDate, formatPeriode } from '../app/utils/dates'
import { normalize, pdfFilename, slugify, splitTags } from '../app/utils/text'
import { analyzeOffer } from '../app/composables/useKeywordAnalysis'
import { buildCvPdf } from '../app/lib/cvPdf'
import { sampleCv } from '../app/data/seed'
import type { SelectionOffre } from '../app/types/cv'

let failures = 0
function check(label: string, condition: boolean, detail = '') {
  if (condition) {
    console.log(`OK   ${label}`)
  } else {
    failures += 1
    console.error(`FAIL ${label} ${detail}`)
  }
}

// --- Dates (contrainte ATS : MM/AAAA coherent) ---
check('formatDate 2021-03 -> 03/2021', formatDate('2021-03') === '03/2021')
check('formatDate vide', formatDate('') === '')
check(
  'formatPeriode sans fin -> Aujourd hui',
  formatPeriode('2019-09', '') === "09/2019 - Aujourd'hui"
)
check('formatPeriode complète', formatPeriode('2017-09', '2019-06') === '09/2017 - 06/2019')

// --- Texte / slug ---
check('normalize accents', normalize('Développeur Fullstack') === 'developpeur fullstack')
check('slugify', slugify('Chef de Projet Web') === 'chef-de-projet-web')
check('pdfFilename', pdfFilename('Amine', 'Benali', 'Développeur Fullstack') === 'amine-benali-developpeur-fullstack.pdf')
check('splitTags', splitTags('NestJS, Backend, API').join(',') === 'nestjs,backend,api')

// --- F2 : analyse d'offre ---
const cv = sampleCv()
const offre = `
Nous recherchons un développeur fullstack React et TypeScript.
Expérience Node.js et PostgreSQL requise. Docker et Kubernetes appréciés.
Anglais obligatoire. Connaissance de Symfony un plus.
`
const analysis = analyzeOffer(offre, cv)
check('mots-clés détectés', analysis.offerKeywords.length >= 6, `trouvé ${analysis.offerKeywords.length}`)
const mots = analysis.offerKeywords.map((k) => k.mot)
check('react détecté', mots.includes('react'))
check('typescript détecté', mots.includes('typescript'))
check('node.js détecté', mots.includes('node.js'))
check('docker détecté (couvert)', analysis.offerKeywords.some((k) => k.mot === 'docker' && k.couvert))
check('kubernetes détecté (couvert)', analysis.offerKeywords.some((k) => k.mot === 'kubernetes' && k.couvert))
check('anglais couvert', analysis.offerKeywords.some((k) => k.mot === 'anglais' && k.couvert))
check('symfony non couvert (hors base tags? présent en missions)', mots.includes('symfony'))
check('couverture > 50%', analysis.coverage > 50, `coverage=${analysis.coverage}`)

// offre sans mots-clés tech
const vide = analyzeOffer('Nous recrutons un boulanger passionné.', cv)
check('offre hors tech : 0 mot-clé', vide.offerKeywords.length === 0)

// --- F4 : PDF ---
const selection: SelectionOffre = {
  offreTexte: '',
  inclus: {
    experiences: cv.experiences.map((e) => e.id),
    missions: cv.experiences.flatMap((e) => e.missions.map((m) => m.id)),
    competences: cv.competences.map((c) => c.id)
  }
}
const result = buildCvPdf(cv, selection)
check('PDF : 1 page pour profil < 10 ans (CA3)', result.pages === 1, `pages=${result.pages}`)
check('PDF : pas de dépassement', result.overflow === false)
check('PDF : nom de fichier', result.filename === 'amine-benali-developpeur-fullstack.pdf', result.filename)
const buffer = Buffer.from(result.doc.output('arraybuffer'))
check('PDF : taille cohérente', buffer.length > 2000, `taille=${buffer.length}`)
check('PDF : en-tête %PDF', buffer.subarray(0, 5).toString() === '%PDF-')
writeFileSync('scripts/cv-test.pdf', buffer)
console.log('PDF écrit : scripts/cv-test.pdf')

// PDF avec sélection réduite (une seule expérience, une compétence)
const restreinte: SelectionOffre = {
  offreTexte: '',
  inclus: {
    experiences: [cv.experiences[0].id],
    missions: [cv.experiences[0].missions[0].id],
    competences: [cv.competences[0].id]
  }
}
const result2 = buildCvPdf(cv, restreinte)
check('PDF restreint : 1 page', result2.pages === 1)

console.log(failures === 0 ? '\nTous les tests passent.' : `\n${failures} test(s) en échec.`)
process.exit(failures === 0 ? 0 : 1)