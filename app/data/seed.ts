import type { CvData } from '~/types/cv'

/** Base CV vide (démarrage utilisateur). */
export function emptyCv(): CvData {
  return {
    version: 1,
    profil: {
      prenom: '',
      nom: '',
      titre: '',
      email: '',
      telephone: '',
      ville: '',
      texte: '',
      liens: []
    },
    experiences: [],
    formations: [],
    competences: []
  }
}

/** Exemple prêt à l'emploi : profil développeur fullstack (page modèle / démo). */
export function sampleCv(): CvData {
  return {
    version: 1,
    profil: {
      prenom: 'Amine',
      nom: 'Benali',
      titre: 'Développeur Fullstack',
      email: 'Amine.benali@example.com',
      telephone: '06 12 34 56 78',
      ville: 'Lyon',
      texte:
        "Développeur fullstack avec 6 ans d'expérience sur des applications web SaaS. Spécialisé en TypeScript, React et Node.js, j'aime les produits utilitaires, le code testé et les équipes autonomes.",
      liens: [
        { label: 'GitHub', url: 'https://github.com/example' },
        { label: 'LinkedIn', url: 'https://www.linkedin.com/in/example' }
      ]
    },
    experiences: [
      {
        id: 'exp-1',
        entreprise: 'SaaSflow',
        poste: 'Développeur Fullstack Senior',
        debut: '2022-03',
        fin: '',
        missions: [
          {
            id: 'm-1',
            texte: 'Conception et développement d’un portail React/TypeScript utilisé par 40 000 utilisateurs mensuels',
            tags: ['react', 'typescript']
          },
          {
            id: 'm-2',
            texte: 'API Node.js/Express avec authentification JWT, tests Jest et déploiement continu GitLab CI',
            tags: ['node.js', 'express', 'jest', 'gitlab ci']
          },
          {
            id: 'm-3',
            texte: 'Migration PostgreSQL vers une architecture microservices sur Docker et Kubernetes',
            tags: ['postgresql', 'docker', 'kubernetes']
          }
        ],
        tags: ['react', 'typescript', 'node.js', 'docker', 'kubernetes']
      },
      {
        id: 'exp-2',
        entreprise: 'Agence Web Lyonnaise',
        poste: 'Développeur Web',
        debut: '2019-09',
        fin: '2022-02',
        missions: [
          {
            id: 'm-4',
            texte: 'Développement de sites et applications PHP/Symfony pour 15 clients PME',
            tags: ['php', 'symfony']
          },
          {
            id: 'm-5',
            texte: 'Intégration HTML/CSS responsive et accessibilité WCAG 2.1',
            tags: ['html', 'css', 'accessibilite']
          }
        ],
        tags: ['php', 'symfony', 'html', 'css']
      }
    ],
    formations: [
      {
        id: 'form-1',
        etablissement: 'Université Claude-Bernard Lyon 1',
        diplome: 'Master Informatique — génie logicielle',
        debut: '2017-09',
        fin: '2019-06'
      }
    ],
    competences: [
      { id: 'c-1', nom: 'TypeScript', categorie: 'Langages', tags: ['typescript', 'ts'] },
      { id: 'c-2', nom: 'JavaScript', categorie: 'Langages', tags: ['javascript', 'js'] },
      { id: 'c-3', nom: 'PHP', categorie: 'Langages', tags: ['php'] },
      { id: 'c-4', nom: 'SQL', categorie: 'Langages', tags: ['sql'] },
      { id: 'c-5', nom: 'React', categorie: 'Frameworks', tags: ['react'] },
      { id: 'c-6', nom: 'Node.js', categorie: 'Frameworks', tags: ['node', 'node.js', 'express'] },
      { id: 'c-7', nom: 'Symfony', categorie: 'Frameworks', tags: ['symfony'] },
      { id: 'c-8', nom: 'Docker', categorie: 'Outils', tags: ['docker'] },
      { id: 'c-9', nom: 'Kubernetes', categorie: 'Outils', tags: ['kubernetes', 'k8s'] },
      { id: 'c-10', nom: 'GitLab CI', categorie: 'Outils', tags: ['gitlab ci', 'ci/cd'] },
      { id: 'c-11', nom: 'PostgreSQL', categorie: 'Bases de données', tags: ['postgresql', 'postgres'] },
      { id: 'c-12', nom: 'Anglais courant', categorie: 'Langues', tags: ['anglais'] }
    ]
  }
}