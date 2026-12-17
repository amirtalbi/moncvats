/**
 * Exemple de CV type généré par métier (pages /cv-ats-[metier]).
 * Utilise le contenu réaliste de exempleContent.ts quand il existe ; sinon
 * retombe sur un exemple généré à partir des mots-clés du métier.
 */
import type { CvData } from '~/types/cv'
import type { Metier } from './metiers'
import { EXEMPLES } from './exempleContent'

const cap = (s: string) => (s ? s.charAt(0).toUpperCase() + s.slice(1) : s)

export function exempleCvPour(metier: Metier): CvData {
  const pack = EXEMPLES[metier.slug]

  if (pack) {
    return {
      version: 1,
      profil: {
        prenom: 'Prénom',
        nom: 'Nom',
        titre: cap(metier.nom),
        texte: pack.profil,
        email: '',
        telephone: '',
        ville: '',
        liens: []
      },
      experiences: pack.experiences.map((e, i) => ({
        id: `e-${i}`,
        entreprise: e.entreprise,
        poste: e.poste,
        debut: e.debut,
        fin: e.fin,
        missions: e.missions.map((m, j) => ({ id: `e-${i}-m-${j}`, texte: m, tags: [] })),
        tags: []
      })),
      formations: [
        {
          id: 'f-0',
          etablissement: pack.formation.etablissement,
          diplome: pack.formation.diplome,
          debut: pack.formation.debut,
          fin: pack.formation.fin
        }
      ],
      competences: pack.competences.flatMap((c, i) =>
        c.noms.map((nom, j) => ({ id: `c-${i}-${j}`, nom, categorie: c.categorie, tags: [] }))
      )
    }
  }

  // Fallback : exemple généré depuis les mots-clés du métier.
  const mots = metier.motsCles
  const poste = metier.nom
  return {
    version: 1,
    profil: {
      prenom: 'Prénom',
      nom: 'Nom',
      titre: cap(poste),
      texte: 'Profil type à adapter : missions récurrentes, résultats chiffrés et outils du métier.',
      email: '',
      telephone: '',
      ville: '',
      liens: []
    },
    experiences: [
      {
        id: 'e-0',
        entreprise: 'Structure type',
        poste: cap(poste),
        debut: '2021-03',
        fin: '',
        missions: [
          { id: 'e-0-m-0', texte: `Missions types du poste : ${mots.slice(0, 3).join(', ')}.`, tags: [] },
          { id: 'e-0-m-1', texte: 'Résultat chiffré à adapter : volume, délai ou qualité.', tags: [] }
        ],
        tags: []
      }
    ],
    formations: [],
    competences: mots.map((mot, i) => ({
      id: `c-${i}`,
      nom: mot,
      categorie: 'Compétences métier',
      tags: []
    }))
  }
}