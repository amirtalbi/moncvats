/** Liste des métiers pour les pages de longue traine /cv-ats-[metier] (CdC §3.2). */

export interface Metier {
  slug: string
  nom: string
  motsCles: string[]
  conseil: string
}

export const METIERS: Metier[] = [
  {
    slug: 'developpeur-backend',
    nom: 'développeur backend',
    motsCles: ['Node.js', 'NestJS', 'Symfony', 'API REST', 'PostgreSQL', 'Docker', 'Kubernetes'],
    conseil:
      'Mettez en avant vos API, votre modèle de données et vos déploiements : les offres backend citent presque toujours Docker, un SGBD et un framework serveur.'
  },
  {
    slug: 'developpeur-frontend',
    nom: 'développeur frontend',
    motsCles: ['React', 'Vue.js', 'TypeScript', 'Nuxt', 'Tailwind CSS', 'Accessibilité'],
    conseil:
      'Listez vos frameworks UI et votre écosystème de build (Vite, Webpack). Accessibilité et performances sont des mots-clés croissants dans les offres.'
  },
  {
    slug: 'developpeur-fullstack',
    nom: 'développeur fullstack',
    motsCles: ['JavaScript', 'TypeScript', 'React', 'Node.js', 'SQL', 'CI/CD'],
    conseil:
      'Votre titre doit contenir « fullstack » littéralement : les ATS filtrent sur le titre du poste. Décrivez des missions couvrant le front et le back.'
  },
  {
    slug: 'data-analyst',
    nom: 'data analyst',
    motsCles: ['SQL', 'Python', 'Power BI', 'Tableau', 'ETL', 'Machine Learning'],
    conseil:
      "Chiffrez vos analyses : « réduit de 30 % les coûts », « modélisé un entrepôt de données ». Les ATS comparent vos puces aux compétences de l'offre."
  },
  {
    slug: 'devops',
    nom: 'ingénieur DevOps',
    motsCles: ['Docker', 'Kubernetes', 'Terraform', 'AWS', 'CI/CD', 'GitLab CI', 'Linux'],
    conseil:
      "Nommez vos outils de CI/CD et vos clouds explicitement. Les offres DevOps listent des stacks techniques précises : reproduisez-les quand c'est vrai."
  },
  {
    slug: 'chef-projet',
    nom: 'chef de projet',
    motsCles: ['Agile', 'Scrum', 'Jira', 'Gestion de projet', 'Backlog', 'Communication'],
    conseil:
      "Mélangez méthodes (Scrum, Kanban) et résultats chiffrés (délais, budgets, équipes). Les soft skills cités dans l'offre doivent apparaître mot pour mot."
  },
  {
    slug: 'product-manager',
    nom: 'product manager',
    motsCles: ['Roadmap', 'User Story', 'Backlog', 'Discovery', 'KPI', 'Jira'],
    conseil:
      'Votre profil doit prouver la boucle discovery/delivery : décisions produit, métriques, collaboration avec les équipes techniques.'
  },
  {
    slug: 'qa-testeur',
    nom: 'testeur QA',
    motsCles: ['Cypress', 'Playwright', 'Selenium', 'Tests', 'Recette', 'TDD'],
    conseil:
      'Précisez vos outils de test automatisé et vos campagnes de recette. Les offres QA citent souvent Cypress ou Playwright : incluez-les si vous les maîtrisez.'
  }
]