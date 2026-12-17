/** Exemples de CV par métier (pages /cv-ats-[metier]) : fictifs, réalistes, chiffrés. */

export interface ExperiencePack {
  entreprise: string
  poste: string
  debut: string
  fin: string
  missions: string[]
}
export interface CompetencePack {
  categorie: string
  noms: string[]
}
export interface ExemplePack {
  profil: string
  experiences: ExperiencePack[]
  formation: { etablissement: string; diplome: string; debut: string; fin: string }
  competences: CompetencePack[]
}

export const EXEMPLES: Record<string, ExemplePack> = {
  'developpeur-backend': {
    profil: "Développeur backend confirmé, à l'aise sur Node.js et PostgreSQL.",
    experiences: [
      {
        entreprise: 'Éditeur SaaS B2B',
        poste: 'Développeur backend senior',
        debut: '2022-04',
        fin: '',
        missions: [
          'Conception de 30+ API REST (Node.js, PostgreSQL) pour 12 000 utilisateurs.',
          'Réduction de 40 % du temps de réponse des endpoints critiques.',
          'CI/CD Docker : déploiements quotidiens sans interruption.'
        ]
      },
      {
        entreprise: 'Agence digitale',
        poste: 'Développeur backend',
        debut: '2019-09',
        fin: '2022-03',
        missions: [
          'Développement de 15 applications web (Symfony, Node.js).',
          'Modélisation de bases de données et migration vers PostgreSQL.'
        ]
      }
    ],
    formation: {
      etablissement: 'Université — Licence Informatique',
      diplome: 'Licence Informatique (Bac+3)',
      debut: '2016-09',
      fin: '2019-06'
    },
    competences: [
      { categorie: 'Techniques', noms: ['Node.js', 'NestJS', 'Symfony', 'API REST', 'PostgreSQL', 'Docker'] },
      { categorie: 'Méthodes', noms: ['Kubernetes', 'Git', 'Tests unitaires', 'Agile'] }
    ]
  },
  'developpeur-frontend': {
    profil: 'Développeur frontend spécialisé en interfaces accessibles et performantes.',
    experiences: [
      {
        entreprise: 'Studio produit digital',
        poste: 'Développeur frontend senior',
        debut: '2021-01',
        fin: '',
        missions: [
          "Interface React/TypeScript d'un SaaS (8 000 utilisateurs/mois).",
          'Score Lighthouse porté de 62 à 95 ; accessibilité WCAG AA.',
          'Design system et composants (Tailwind, Storybook).'
        ]
      },
      {
        entreprise: 'Agence web',
        poste: 'Développeur frontend',
        debut: '2018-09',
        fin: '2020-12',
        missions: [
          'Intégration de 20 sites et applications Vue.js responsive.',
          'Optimisation des performances : -35 % de temps de chargement.'
        ]
      }
    ],
    formation: {
      etablissement: 'École informatique',
      diplome: 'Bachelor Développeur web',
      debut: '2015-09',
      fin: '2018-06'
    },
    competences: [
      { categorie: 'Techniques', noms: ['React', 'Vue.js', 'TypeScript', 'Nuxt', 'Tailwind CSS'] },
      { categorie: 'Qualité', noms: ['Accessibilité', 'Vite', 'Tests visuels', 'Git'] }
    ]
  },
  'developpeur-fullstack': {
    profil: "Développeur fullstack, 6 ans d'expérience sur des applications web SaaS.",
    experiences: [
      {
        entreprise: 'Scale-up SaaS B2B',
        poste: 'Développeur fullstack senior',
        debut: '2021-06',
        fin: '',
        missions: [
          'Fonctionnalités full stack (React + Node.js) pour 20 000 utilisateurs.',
          '-30 % de bugs de production grâce aux tests et revues de code.',
          'Discovery produit : spécifications, KPI, itérations.'
        ]
      },
      {
        entreprise: 'PME logicielle',
        poste: 'Développeur fullstack',
        debut: '2018-02',
        fin: '2021-05',
        missions: [
          "Évolution d'une application de gestion (React, PostgreSQL).",
          'Mise en place de la CI/CD et du monitoring.'
        ]
      }
    ],
    formation: {
      etablissement: 'Université — Master Informatique',
      diplome: 'Master Informatique (Bac+5)',
      debut: '2016-09',
      fin: '2018-01'
    },
    competences: [
      { categorie: 'Techniques', noms: ['JavaScript', 'TypeScript', 'React', 'Node.js', 'SQL'] },
      { categorie: 'Méthodes', noms: ['CI/CD', 'Tests', 'Agile/Scrum', 'Revue de code'] }
    ]
  },
  'data-analyst': {
    profil: 'Data analyst orienté décision : des données aux recommandations mesurables.',
    experiences: [
      {
        entreprise: 'Marketplace e-commerce',
        poste: 'Data analyst',
        debut: '2022-02',
        fin: '',
        missions: [
          "Entrepôt de données et 40 indicateurs suivis par le management.",
          "Analyse du tunnel d'achat : +8 % de conversion.",
          'Tableaux de bord Power BI adoptés par 5 équipes.'
        ]
      },
      {
        entreprise: 'Cabinet de conseil',
        poste: 'Analyste data',
        debut: '2019-08',
        fin: '2022-01',
        missions: [
          'ETL et qualité de données pour 10 clients (Python, SQL).',
          'Segmentation client et scoring.'
        ]
      }
    ],
    formation: {
      etablissement: 'Université — Master Data',
      diplome: 'Master Data Science (Bac+5)',
      debut: '2017-09',
      fin: '2019-07'
    },
    competences: [
      { categorie: 'Techniques', noms: ['SQL', 'Python', 'Power BI', 'Tableau', 'ETL'] },
      { categorie: 'Méthodes', noms: ['Machine Learning', 'Segmentation', 'A/B test', 'Storytelling'] }
    ]
  },
  devops: {
    profil: "Ingénieur DevOps : automatiser le répétable, fiabiliser le critique.",
    experiences: [
      {
        entreprise: 'Scale-up SaaS',
        poste: 'Ingénieur DevOps',
        debut: '2021-09',
        fin: '',
        missions: [
          'Infrastructure as Code (Terraform) sur AWS, 100 % automatisée.',
          "Déploiements Kubernetes : -60 % d'incidents de mise en production.",
          'Observabilité : MTTR réduit de moitié.'
        ]
      },
      {
        entreprise: 'ESN / intégrateur',
        poste: 'Administrateur systèmes',
        debut: '2018-03',
        fin: '2021-08',
        missions: [
          'Exploitation de 50 serveurs Linux, routines automatisées (GitLab CI).',
          'Sauvegardes et plan de reprise testés trimestriellement.'
        ]
      }
    ],
    formation: {
      etablissement: "École d'ingénieur — Systèmes",
      diplome: "Diplôme d'ingénieur (Bac+5)",
      debut: '2013-09',
      fin: '2018-06'
    },
    competences: [
      { categorie: 'Techniques', noms: ['Docker', 'Kubernetes', 'Terraform', 'AWS', 'CI/CD', 'GitLab CI', 'Linux'] },
      { categorie: 'Pratiques', noms: ['Observabilité', 'Sécurité', 'SRE', 'Automatisation'] }
    ]
  },
  'chef-projet': {
    profil: 'Chef de projet digital : cadrer, fluidifier la livraison, tenir les engagements.',
    experiences: [
      {
        entreprise: 'Éditeur logiciel B2B',
        poste: 'Chef de projet',
        debut: '2020-05',
        fin: '',
        missions: [
          'Pilotage de 3 refontes livrées dans les délais (40 000 utilisateurs).',
          "Cérémonies Agile : vélocité de l'équipe en hausse de 25 %.",
          'Animation du backlog et relation clients.'
        ]
      },
      {
        entreprise: 'PME services numériques',
        poste: 'Chef de projet junior',
        debut: '2017-09',
        fin: '2020-04',
        missions: [
          "Coordination d'une équipe de 6 développeurs sur 5 chantiers.",
          'Suivi budget et planning ; reporting mensuel.'
        ]
      }
    ],
    formation: {
      etablissement: 'Université — Management des SI',
      diplome: 'Master Management des SI (Bac+5)',
      debut: '2015-09',
      fin: '2017-08'
    },
    competences: [
      { categorie: 'Méthodes', noms: ['Agile', 'Scrum', 'Kanban', 'Jira'] },
      { categorie: 'Pilotage', noms: ['Gestion de projet', 'Backlog', 'Budget', 'Communication'] }
    ]
  },
  'product-manager': {
    profil: 'Product manager orienté valeur : prioriser ce qui déplace la métrique.',
    experiences: [
      {
        entreprise: 'Scale-up SaaS',
        poste: 'Product manager',
        debut: '2021-08',
        fin: '',
        missions: [
          'Roadmap trimestrielle ; 4 lancements majeurs par an.',
          "Découverte utilisateur : +12 % d'activation sur le funnel.",
          'KPI suivis en continu (rétention, conversion, NPS).'
        ]
      },
      {
        entreprise: 'Éditeur logiciel',
        poste: 'Product owner',
        debut: '2018-06',
        fin: '2021-07',
        missions: [
          'Backlog et user stories pour 2 équipes.',
          'Recette et acceptation des fonctionnalités clés.'
        ]
      }
    ],
    formation: {
      etablissement: 'Université — Marketing',
      diplome: 'Master Marketing & Management (Bac+5)',
      debut: '2016-09',
      fin: '2018-06'
    },
    competences: [
      { categorie: 'Produit', noms: ['Roadmap', 'User Story', 'Discovery', 'KPI'] },
      { categorie: 'Outils', noms: ['Jira', 'Analytics', 'A/B test', 'Priorisation'] }
    ]
  },
  'qa-testeur': {
    profil: "Testeur QA : automatiser le répétable, poursuivre le critique.",
    experiences: [
      {
        entreprise: 'Éditeur SaaS',
        poste: 'Testeur QA',
        debut: '2021-02',
        fin: '',
        missions: [
          'Tests automatisés (Cypress, Playwright) : 300 scénarios en CI.',
          'Recette et suivi des anomalies : -40 % de bugs en production.',
          'Plan de test et reporting des lancements.'
        ]
      },
      {
        entreprise: 'Prestataire informatique',
        poste: 'Testeur QA',
        debut: '2018-09',
        fin: '2021-01',
        missions: [
          'Tests manuels et récurrences web et mobile.',
          'Rédaction de cas de test et procédures de recette.'
        ]
      }
    ],
    formation: {
      etablissement: 'Licence Professionnelle',
      diplome: 'Licence Pro Qualité logicielle (Bac+3)',
      debut: '2015-09',
      fin: '2018-06'
    },
    competences: [
      { categorie: 'Automatisation', noms: ['Cypress', 'Playwright', 'Selenium', 'TDD'] },
      { categorie: 'Qualité', noms: ['Recette', 'Tests', 'Rigueur', 'Reporting'] }
    ]
  },
  'chauffeur-livreur': {
    profil: 'Chauffeur-livreur expérimenté : tournée urbaine et régionale, ponctualité et sécurité.',
    experiences: [
      {
        entreprise: 'Logistique du dernier kilomètre',
        poste: 'Chauffeur-livreur',
        debut: '2021-04',
        fin: '',
        missions: [
          'Tournée urbaine de 40 à 60 colis par jour, créneaux respectés.',
          'Chargement, arrimage et contrôle des commandes (CACES 3).',
          'Preuve de livraison et relation client sur GPS.'
        ]
      },
      {
        entreprise: 'Grande distribution',
        poste: 'Préparateur et livreur',
        debut: '2018-06',
        fin: '2021-03',
        missions: [
          'Préparation et livraison de commandes alimentaires frais.',
          'Respect de la sécurité et de la chaîne du froid.'
        ]
      }
    ],
    formation: {
      etablissement: 'Centre de formation routière',
      diplome: 'Permis B + CACES 3',
      debut: '2018-01',
      fin: '2018-03'
    },
    competences: [
      { categorie: 'Conduite et logistique', noms: ['Permis B', 'CACES 3', 'Tournée', 'GPS'] },
      { categorie: 'Savoir-être', noms: ['Ponctualité', 'Sécurité', 'Relation client', 'Respect des délais'] }
    ]
  },
  'aide-soignant': {
    profil: "Aide-soignant diplômé (DEAS) : EHPAD et domicile, attention aux personnes fragiles.",
    experiences: [
      {
        entreprise: 'EHPAD Les Tilleuls',
        poste: 'Aide-soignant',
        debut: '2021-09',
        fin: '',
        missions: [
          "Soins d'hygiène et de confort auprès de 22 résidents.",
          'Mise à jour du dossier de soins et transmissions.',
          'Accompagnement des publics dépendants (GRI, Alzheimer).'
        ]
      },
      {
        entreprise: "Service d'aide à domicile",
        poste: 'Aide-soignant',
        debut: '2018-03',
        fin: '2021-08',
        missions: [
          'Aide au lever, au coucher et aux repas à domicile.',
          'Prise en charge des protocoles et surveillance simple.'
        ]
      }
    ],
    formation: {
      etablissement: 'Institut de formation médico-social',
      diplome: "DEAS (Diplôme d'État d'aide-soignant)",
      debut: '2016-09',
      fin: '2018-06'
    },
    competences: [
      { categorie: 'Soins', noms: ["Soins d'hygiène", 'Dossier patient', 'Protocoles de soins', 'Gériatrie'] },
      { categorie: 'Relation', noms: ['Travail en équipe', 'Écoute', 'Discrétion', 'Polyvalence'] }
    ]
  },
  comptable: {
    profil: "Comptable général autonome : de l'écriture comptable à la liasse, rigueur et échéances.",
    experiences: [
      {
        entreprise: 'PME négoce (60 salariés)',
        poste: 'Comptable',
        debut: '2020-01',
        fin: '',
        missions: [
          'Tenue complète : fournisseurs, clients et comptes généraux.',
          'Préparation des liasses fiscales et déclarations de TVA.',
          'Rapprochements bancaires et lettrage sous Sage et Excel.'
        ]
      },
      {
        entreprise: 'Cabinet comptable',
        poste: 'Comptable junior',
        debut: '2017-09',
        fin: '2019-12',
        missions: [
          "Suivi d'un portefeuille de 30 clients TPE/PME.",
          'Révisions comptables et préparation des bilans.'
        ]
      }
    ],
    formation: {
      etablissement: 'BTS Comptabilité',
      diplome: 'BTS Comptabilité et Gestion (Bac+2)',
      debut: '2015-09',
      fin: '2017-06'
    },
    competences: [
      { categorie: 'Comptabilité', noms: ['Comptabilité générale', 'Révision', 'Liasse fiscale', 'Rapprochement bancaire', 'Gestion TVA'] },
      { categorie: 'Outils', noms: ['Excel', 'Sage', 'Ciel', 'Pennylane'] }
    ]
  },
  vendeur: {
    profil: 'Vendeur conseil orienté expérience client : conseil, vente additionnelle, objectifs.',
    experiences: [
      {
        entreprise: 'Enseigne sport (magasin 400 m²)',
        poste: 'Vendeur conseil',
        debut: '2021-03',
        fin: '',
        missions: [
          'Conseil client et vente additionnelle : panier moyen +15 %.',
          'Mise en avant des promotions et animation du stand.',
          'Objectifs mensuels de CA atteints sur 12 mois.'
        ]
      },
      {
        entreprise: 'Grande distribution (rayon textile)',
        poste: 'Vendeur',
        debut: '2018-09',
        fin: '2021-02',
        missions: [
          'Accueil, encaissement et réimplantation en rayon.',
          'Étiquetage, inventaire et respect du merchandising.'
        ]
      }
    ],
    formation: {
      etablissement: 'BTS Négociation',
      diplome: 'BTS Négociation et Animation Commerciale (Bac+2)',
      debut: '2016-09',
      fin: '2018-06'
    },
    competences: [
      { categorie: 'Vente', noms: ['Techniques de vente', 'Merchandising', 'Relation client', 'Encaissement'] },
      { categorie: 'Performance', noms: ['Respect des objectifs', 'Mise en avant produits', 'Conseil', 'Polyvalence'] }
    ]
  },
  infirmier: {
    profil: "Infirmier(ère) diplômé(e) : rigueur des protocoles et suivi du dossier de soins.",
    experiences: [
      {
        entreprise: 'CHU — service de médecine',
        poste: 'Infirmier(ère)',
        debut: '2020-09',
        fin: '',
        missions: [
          'Soins paramédicaux et traitements pour 15 patients.',
          'Pansements, prélèvements et surveillance des constantes.',
          'Dossier de soins et transmissions en équipe.'
        ]
      },
      {
        entreprise: 'Cabinet infirmier libéral',
        poste: 'Infirmier(ère)',
        debut: '2017-06',
        fin: '2020-08',
        missions: [
          'Soins à domicile, pansements et injections.',
          'Stérilisation et suivi des patients chroniques.'
        ]
      }
    ],
    formation: {
      etablissement: 'IFSI',
      diplome: 'DE — Infirmier(ère)',
      debut: '2014-09',
      fin: '2017-06'
    },
    competences: [
      { categorie: 'Soins', noms: ['Soins paramédicaux', 'Pansements', 'Administration de traitements', 'Stérilisation'] },
      { categorie: 'Clinique', noms: ['Dossier de soins', 'Urgences', 'Protocoles', 'Travail en équipe'] }
    ]
  },
  'assistant-administratif': {
    profil: "Assistant(e) administratif(ve) polyvalent(e) : de l'agenda à la facturation.",
    experiences: [
      {
        entreprise: 'PME services (45 salariés)',
        poste: 'Assistant administratif',
        debut: '2019-02',
        fin: '',
        missions: [
          'Gestion de 80 dossiers par mois : saisie, suivi, classement.',
          'Facturation et relances clients ; reporting hebdomadaire.',
          'Accueil, agenda et filtrage des appels.'
        ]
      },
      {
        entreprise: 'Cabinet / étude',
        poste: 'Assistant administratif junior',
        debut: '2016-09',
        fin: '2019-01',
        missions: [
          'Traitement des dossiers clients et rédaction de courriers.',
          'Gestion des agendas et des relances.'
        ]
      }
    ],
    formation: {
      etablissement: 'Organisme de formation',
      diplome: 'Titre professionnel Assistant administratif',
      debut: '2015-09',
      fin: '2016-06'
    },
    competences: [
      { categorie: 'Gestion', noms: ['Gestion administrative', 'Facturation', 'Traitement de dossiers', 'Agenda'] },
      { categorie: 'Savoir-être', noms: ['Excel', 'Polyvalence', 'Rigueur', 'Relation client'] }
    ]
  },
  'preparateur-commandes': {
    profil: 'Préparateur de commandes : cadence, sécurité et fiabilité des envois.',
    experiences: [
      {
        entreprise: 'Plateforme logistique',
        poste: 'Préparateur de commandes',
        debut: '2021-05',
        fin: '',
        missions: [
          'Préparation de 150 commandes par jour au transpalette et piste sonore.',
          'Contrôle qualité des envois : -50 % de litiges clients.',
          'Respect des règles de sécurité en entrepôt.'
        ]
      },
      {
        entreprise: 'Distribution alimentaire',
        poste: 'Préparateur',
        debut: '2018-08',
        fin: '2021-04',
        missions: [
          'Préparation de commandes frais et respect de la chaîne du froid.',
          'Réception et mise en stock.'
        ]
      }
    ],
    formation: {
      etablissement: 'Organisme de formation logistique',
      diplome: 'CACES préparateur logistique',
      debut: '2018-02',
      fin: '2018-04'
    },
    competences: [
      { categorie: 'Logistique', noms: ['CACES', 'Préparation de commandes', 'Piste sonore', 'Transpalette'] },
      { categorie: 'Performance', noms: ['Cadence', 'Sécurité', 'Fiabilité', 'Travail en équipe'] }
    ]
  },
  electricien: {
    profil: 'Électricien du bâtiment : installations conformes, dépannage et mise aux normes.',
    experiences: [
      {
        entreprise: 'Entreprise électrique régionale',
        poste: 'Électricien',
        debut: '2019-03',
        fin: '',
        missions: [
          'Installations conformes NF 15-100 en résidentiel et tertiaire.',
          "Dépannage et mise aux normes d'installations existantes.",
          "Lecture de plans et câblage d'armoires divisionnaires."
        ]
      },
      {
        entreprise: 'PME bâtiment',
        poste: 'Électricien',
        debut: '2015-09',
        fin: '2019-02',
        missions: [
          "Câblage et pose d'appareils et de tableaux.",
          'Repérage des pannes et diagnostic.'
        ]
      }
    ],
    formation: {
      etablissement: 'CAP / Bac Pro Électricité',
      diplome: 'CAP Électricien',
      debut: '2012-09',
      fin: '2015-06'
    },
    competences: [
      { categorie: 'Technique', noms: ['Lecture de plans', 'Câblage', 'Norme NF 15-100', 'Habilitation électrique', 'Dépannage', 'Mise aux normes'] },
      { categorie: 'Chantier', noms: ['Sécurité', 'Respect des délais', 'Polyvalence', 'Relation client'] }
    ]
  }
}
