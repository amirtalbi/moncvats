/**
 * Exemple de CV type généré par métier (pages /cv-ats-[metier]).
 * Chaque exemple porte les mots-clés du métier (titre, poste, compétences, missions)
 * pour illustrer la structure ATS propre au métier, plutôt qu'un CV générique.
 */
import type { CvData } from '~/types/cv'
import type { Metier } from './metiers'

const cap = (s: string) => (s ? s.charAt(0).toUpperCase() + s.slice(1) : s)

export function exempleCvPour(metier: Metier): CvData {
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
        id: 'e-1',
        entreprise: 'Structure type',
        poste: cap(poste),
        debut: '2021-03',
        fin: '',
        missions: [
          {
            id: 'm-1',
            texte: `Missions types du poste : ${mots.slice(0, 3).join(', ')}.`,
            tags: []
          },
          {
            id: 'm-2',
            texte: 'Résultat chiffré à adapter : volume, délai ou indicateur de qualité du métier.',
            tags: []
          },
          {
            id: 'm-3',
            texte: `Outils et méthodes : ${mots.slice(3, 6).join(', ') || 'à adapter selon votre parcours'}.`,
            tags: []
          }
        ],
        tags: []
      }
    ],
    formations: [
      {
        id: 'f-1',
        etablissement: 'Établissement type',
        diplome: 'Diplôme ou certification type du métier',
        debut: '2018-09',
        fin: '2021-06'
      }
    ],
    competences: mots.map((mot, i) => ({
      id: `c-${i}`,
      nom: mot,
      categorie: 'Compétences métier',
      tags: []
    }))
  }
}