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
  },
  {
    slug: 'chauffeur-livreur',
    nom: 'chauffeur-livreur',
    motsCles: ['Permis B', 'CACES 3', 'Tournée', 'Préparation de commandes', 'GPS', 'Respect des délais'],
    conseil:
      "Indiquez votre permis, vos CACES et le type de tournée (urbaine, régionale). Les offres insistent sur la sécurité et les délais : chiffrez vos livraisons quotidiennes."
  },
  {
    slug: 'aide-soignant',
    nom: 'aide-soignant',
    motsCles: ["Soins d'hygiène", 'Aide à la personne', 'Dossier patient', 'Protocoles de soins', 'Travail en équipe', 'Gériatrie'],
    conseil:
      'Précisez votre diplôme (DEAS) et les publics accompagnés (EHPAD, domicile, handicap). Les structures citent la polyvalence et le relationnel : illustrez-les par des exemples de soins.'
  },
  {
    slug: 'comptable',
    nom: 'comptable',
    motsCles: ['Comptabilité générale', 'Révision', 'Liasse fiscale', 'Rapprochement bancaire', 'Excel', 'Gestion TVA'],
    conseil:
      'Nommez vos logiciels comptables (Sage, Ciel, Pennylane) et votre périmètre (fournisseurs, clients, déclarations). Chiffrez les liasses produites et les comptes tenus.'
  },
  {
    slug: 'vendeur',
    nom: 'vendeur',
    motsCles: ['Techniques de vente', 'Merchandising', 'Encaissement', 'Relation client', 'Respect des objectifs', 'Mise en avant produits'],
    conseil:
      'Mettez en avant vos résultats chiffrés (CA, atteinte des objectifs, animation des stands). Le retail cite la relation client et la force de vente : donnez des exemples concrets.'
  },
  {
    slug: 'infirmier',
    nom: 'infirmier',
    motsCles: ['Soins paramédicaux', 'Pansements', 'Administration de traitements', 'Dossier de soins', 'Stérilisation', 'Urgences'],
    conseil:
      "Indiquez votre spécialité et les contextes d'exercice (hospitalier, libéral, EHPAD). Les offres citent la rigueur et le suivi du dossier patient : décrivez vos protocoles et les urgences gérées."
  },
  {
    slug: 'assistant-administratif',
    nom: 'assistant administratif',
    motsCles: ['Gestion administrative', 'Facturation', 'Traitement de dossiers', 'Agenda', 'Excel', 'Polyvalence'],
    conseil:
      'Détaillez vos outils (suite bureautique, ERP) et le volume de dossiers traités. Les offres administratives citent la rigueur et la polyvalence : quantifyz vos productions.'
  },
  {
    slug: 'preparateur-commandes',
    nom: 'préparateur de commandes',
    motsCles: ['CACES', 'Préparation de commandes', 'Piste sonore', 'Transpalette', 'Cadence', 'Sécurité'],
    conseil:
      'Précisez vos CACES et vos outils (piste sonore, transpalette). Les offres logistiques citent la cadence et la sécurité : chiffrez vos commandes préparées par journée.'
  },
  {
    slug: 'electricien',
    nom: 'électricien',
    motsCles: ['Lecture de plans', 'Câblage', 'Norme NF 15-100', 'Habilitation électrique', 'Dépannage', 'Mise aux normes'],
    conseil:
      'Mentionnez vos habilitations et la norme appliquée (NF 15-100). Les offres du bâtiment citent le dépannage et la mise aux normes : décrivez vos chantiers et vos interventions.'
  }
]