/** Liste des métiers pour les pages de longue traine /cv-ats-[metier] (CdC §3.2). */

export interface Metier {
  slug: string
  nom: string
  motsCles: string[]
  conseil: string
  competences: string[]
  sections: string[]
  erreurs: string[]
}

export const METIERS: Metier[] = [
  {
    slug: "developpeur-backend",
    nom: "développeur backend",
    motsCles: ["Node.js", "NestJS", "Symfony", "API REST", "PostgreSQL", "Docker", "Kubernetes"],
    conseil: "Mettez en avant vos API, votre modèle de données et vos déploiements : les offres backend citent presque toujours Docker, un SGBD et un framework serveur.",
    competences: ["Conception d'API REST / GraphQL", "Modélisation de bases de données SQL", "Conteneurisation Docker", "Tests automatisés", "CI/CD et déploiement continu"],
    sections: ["Expériences professionnelles", "Stack technique", "Projets backend", "Compétences techniques", "Formation"],
    erreurs: ["Technologies nommées vaguement : « développement web » ne correspond à aucune offre. Nommez le framework serveur (NestJS, Symfony), le SGBD (PostgreSQL) et les outils de déploiement.", "Missions sans résultat chiffré : « développé des API » n'impressionne pas. Mesurez l'impact — « réduit le temps de réponse de 40 % », « servi 12 000 utilisateurs »."]
  },
  {
    slug: "developpeur-frontend",
    nom: "développeur frontend",
    motsCles: ["React", "Vue.js", "TypeScript", "Nuxt", "Tailwind CSS", "Accessibilité"],
    conseil: "Listez vos frameworks UI et votre écosystème de build (Vite, Webpack). Accessibilité et performances sont des mots-clés croissants dans les offres.",
    competences: ["React ou Vue.js", "TypeScript", "Intégration HTML/CSS responsive", "Accessibilité (WCAG)", "Optimisation des performances"],
    sections: ["Expériences professionnelles", "Compétences UI", "Projets front-end", "Outils de build", "Formation"],
    erreurs: ["Frameworks cités implicitement : « création d'interfaces » ne matche pas « React ». Écrivez le framework exact que vous utilisez.", "Accessibilité oubliée : les offres citent le contraste, les labels et la navigation clavier. Ajoutez ces mots-clés quand c'est vrai."]
  },
  {
    slug: "developpeur-fullstack",
    nom: "développeur fullstack",
    motsCles: ["JavaScript", "TypeScript", "React", "Node.js", "SQL", "CI/CD"],
    conseil: "Votre titre doit contenir « fullstack » littéralement : les ATS filtrent sur le titre du poste. Décrivez des missions couvrant le front et le back.",
    competences: ["JavaScript / TypeScript", "React et Node.js", "Bases de données SQL", "API REST", "CI/CD"],
    sections: ["Expériences professionnelles", "Compétences front et back", "Projets fullstack", "Formation"],
    erreurs: ["Titre trop générique : « développeur web » passe sous le filtre « fullstack ». Reprenez l'intitulé exact de l'offre.", "Double compétence non prouvée : alternez puces front et back dans chaque expérience pour montrer la polyvalence réelle."]
  },
  {
    slug: "data-analyst",
    nom: "data analyst",
    motsCles: ["SQL", "Python", "Power BI", "Tableau", "ETL", "Machine Learning"],
    conseil: "Chiffrez vos analyses : « réduit de 30 % les coûts », « modélisé un entrepôt de données ». Les ATS comparent vos puces aux compétences de l'offre.",
    competences: ["SQL et Python pour l'analyse", "Visualisation (Power BI, Tableau)", "Pipelines ETL", "Statistiques et modélisation", "Machine learning"],
    sections: ["Expériences professionnelles", "Compétences analytiques", "Projets data", "Outils", "Formation"],
    erreurs: ["Analyses sans conclusion business : « analysé les ventes » ne suffit pas. Tirez la conclusion — « identifié 15 % d'économies potentielles ».", "Outils de visualisation oubliés : les offres citent Power BI ou Tableau explicitement. Nommez l'outil que vous maîtrisez."]
  },
  {
    slug: "devops",
    nom: "ingénieur DevOps",
    motsCles: ["Docker", "Kubernetes", "Terraform", "AWS", "CI/CD", "GitLab CI", "Linux"],
    conseil: "Nommez vos outils de CI/CD et vos clouds explicitement. Les offres DevOps listent des stacks techniques précises : reproduisez-les quand c'est vrai.",
    competences: ["Containerisation Docker et Kubernetes", "Infrastructure as Code (Terraform)", "Cloud (AWS, GCP, Azure)", "Pipelines CI/CD", "Monitoring et observabilité"],
    sections: ["Expériences professionnelles", "Stack DevOps", "Projets d'infrastructure", "Certifications", "Formation"],
    erreurs: ["Clouds nommés vaguement : « cloud » ne matche pas « AWS ». Nommez le fournisseur et les services (EC2, S3, EKS).", "Infrastructure as Code absent : Terraform ou Ansible sont cités dans presque toutes les offres DevOps. Mentionnez-les quand c'est vrai."]
  },
  {
    slug: "chef-projet",
    nom: "chef de projet",
    motsCles: ["Agile", "Scrum", "Jira", "Gestion de projet", "Backlog", "Communication"],
    conseil: "Mélangez méthodes (Scrum, Kanban) et résultats chiffrés (délais, budgets, équipes). Les soft skills cités dans l'offre doivent apparaître mot pour mot.",
    competences: ["Méthodes Agile (Scrum, Kanban)", "Gestion de backlog et priorisation", "Pilotage de budget et délais", "Communication parties prenantes", "Outils (Jira, Notion)"],
    sections: ["Expériences professionnelles", "Méthodes et outils", "Projets pilotés", "Formation"],
    erreurs: ["Méthodes citées sans preuve : « Agile » sans concrétisation ne convainc pas. Décrivez le rôle et le résultat (sprints livrés à temps).", "Soft skills absents : les offres citent communication, leadership, gestion de conflit. Reprenez ces termes mot pour mot."]
  },
  {
    slug: "product-manager",
    nom: "product manager",
    motsCles: ["Roadmap", "User Story", "Backlog", "Discovery", "KPI", "Jira"],
    conseil: "Votre profil doit prouver la boucle discovery/delivery : décisions produit, métriques, collaboration avec les équipes techniques.",
    competences: ["Discovery et delivery produit", "Roadmap et priorisation", "User stories et backlog", "Métriques et KPI", "Collaboration design/dev"],
    sections: ["Expériences professionnelles", "Réalisations produit", "Métriques", "Formation"],
    erreurs: ["Produit sans métriques : « géré la roadmap » ne prouve pas l'impact. Chiffrez (adoption, rétention, KPI atteints).", "Discovery omise : les offres veulent la boucle discovery/delivery. Décrivez les décisions produit et les tests utilisateurs."]
  },
  {
    slug: "qa-testeur",
    nom: "testeur QA",
    motsCles: ["Cypress", "Playwright", "Selenium", "Tests", "Recette", "TDD"],
    conseil: "Précisez vos outils de test automatisé et vos campagnes de recette. Les offres QA citent souvent Cypress ou Playwright : incluez-les si vous les maîtrisez.",
    competences: ["Tests automatisés (Cypress, Playwright)", "Campagnes de recette", "Selenium", "TDD / tests unitaires", "Report de bugs"],
    sections: ["Expériences professionnelles", "Outils de test", "Campagnes de recette", "Formation"],
    erreurs: ["Outils de test absents : « assurance qualité » ne matche pas « Cypress ». Nommez le framework d'automatisation utilisé.", "Recette sans périmètre : décrivez ce qui a été testé (régression, non-régression, performance) et le volume de cas."]
  },
  {
    slug: "chauffeur-livreur",
    nom: "chauffeur-livreur",
    motsCles: ["Permis B", "CACES 3", "Tournée", "Préparation de commandes", "GPS", "Respect des délais"],
    conseil: "Indiquez votre permis, vos CACES et le type de tournée (urbaine, régionale). Les offres insistent sur la sécurité et les délais : chiffrez vos livraisons quotidiennes.",
    competences: ["Conduite de véhicule utilitaire", "Préparation et optimisation de tournée", "Respect des délais et de la sécurité", "Chargement / déchargement", "Relation client à la livraison"],
    sections: ["Expériences professionnelles", "Permis et CACES", "Résultats de livraison", "Formation"],
    erreurs: ["Permis et CACES oubliés : ce sont des filtres éliminatoires. Indiquez le permis B et les CACES (3, 3A) clairement.", "Livraisons non chiffrées : « livré des colis » ne suffit pas. Précisez le volume quotidien et le taux de respect des délais."]
  },
  {
    slug: "aide-soignant",
    nom: "aide-soignant",
    motsCles: ["Soins d'hygiène", "Aide à la personne", "Dossier patient", "Protocoles de soins", "Travail en équipe", "Gériatrie"],
    conseil: "Précisez votre diplôme (DEAS) et les publics accompagnés (EHPAD, domicile, handicap). Les structures citent la polyvalence et le relationnel : illustrez-les par des exemples de soins.",
    competences: ["Soins d'hygiène et de confort", "Aide aux actes techniques", "Suivi du dossier patient", "Travail en équipe soignante", "Relation avec les familles"],
    sections: ["Expériences professionnelles", "Soins et protocoles", "Diplômes et certifications", "Formation"],
    erreurs: ["Diplôme (DEAS) non indiqué : c'est un prérequis légal. Mentionnez le DEAS et les certifications (garde, hygiène).", "Soins décrits vaguement : « assisté les patients » ne suffit pas. Décrivez les actes réalisés et les publics accompagnés."]
  },
  {
    slug: "comptable",
    nom: "comptable",
    motsCles: ["Comptabilité générale", "Révision", "Liasse fiscale", "Rapprochement bancaire", "Excel", "Gestion TVA"],
    conseil: "Nommez vos logiciels comptables (Sage, Ciel, Pennylane) et votre périmètre (fournisseurs, clients, déclarations). Chiffrez les liasses produites et les comptes tenus.",
    competences: ["Comptabilité générale et fournisseurs", "Révision et rapprochements", "Déclarations TVA et fiscales", "Logiciels (Sage, Pennylane)", "Excel avancé"],
    sections: ["Expériences professionnelles", "Logiciels comptables", "Périmètre tenu", "Formation"],
    erreurs: ["Logiciels non nommés : les offres citent Sage, Ciel ou Pennylane. Indiquez celui que vous maîtrisez.", "Périmètre flou : « tenu la comptabilité » ne suffit pas. Précisez le volume (liasses, comptes, déclarations)."]
  },
  {
    slug: "vendeur",
    nom: "vendeur",
    motsCles: ["Techniques de vente", "Merchandising", "Encaissement", "Relation client", "Respect des objectifs", "Mise en avant produits"],
    conseil: "Mettez en avant vos résultats chiffrés (CA, atteinte des objectifs, animation des stands). Le retail cite la relation client et la force de vente : donnez des exemples concrets.",
    competences: ["Techniques de vente et conseil client", "Merchandising et mise en avant", "Encaissement et gestion de caisse", "Atteinte des objectifs commerciaux", "Animation de l'espace de vente"],
    sections: ["Expériences professionnelles", "Résultats commerciaux", "Compétences vente", "Formation"],
    erreurs: ["Résultats absents : « vendu des produits » ne suffit pas. Chiffrez le CA, le taux d'atteinte des objectifs ou la valeur par client.", "Techniques de vente génériques : décrivez la méthode (conseil, vente additionnelle) plutôt que la simple présence en rayon."]
  },
  {
    slug: "infirmier",
    nom: "infirmier",
    motsCles: ["Soins paramédicaux", "Pansements", "Administration de traitements", "Dossier de soins", "Stérilisation", "Urgences"],
    conseil: "Indiquez votre spécialité et les contextes d'exercice (hospitalier, libéral, EHPAD). Les offres citent la rigueur et le suivi du dossier patient : décrivez vos protocoles et les urgences gérées.",
    competences: ["Soins paramédicaux et pansements", "Administration de traitements", "Suivi du dossier de soins", "Prévention et hygiène", "Gestion des urgences"],
    sections: ["Expériences professionnelles", "Soins réalisés", "Contextes d'exercice", "Diplôme et spécialisation"],
    erreurs: ["Spécialité non précisée : « infirmier » est trop large. Indiquez la spécialité (réanimation, bloc, coordination) et les contextes.", "Actes sans protocole : décrivez les soins réalisés selon les protocoles et le suivi du dossier, pas juste « effectué des soins »."]
  },
  {
    slug: "assistant-administratif",
    nom: "assistant administratif",
    motsCles: ["Gestion administrative", "Facturation", "Traitement de dossiers", "Agenda", "Excel", "Polyvalence"],
    conseil: "Détaillez vos outils (suite bureautique, ERP) et le volume de dossiers traités. Les offres administratives citent la rigueur et la polyvalence : quantifyz vos productions.",
    competences: ["Gestion administrative et dossiers", "Facturation et relances", "Organisation d'agenda et réunions", "Suite bureautique et ERP", "Traitement du courrier"],
    sections: ["Expériences professionnelles", "Outils et logiciels", "Volume traité", "Formation"],
    erreurs: ["Volume non quantifié : « géré l'administratif » ne suffit pas. Précisez le nombre de dossiers, factures ou contacts par jour.", "Outils non nommés : les offres citent des ERP ou suites bureautiques. Indiquez ceux que vous maîtrisez."]
  },
  {
    slug: "preparateur-commandes",
    nom: "préparateur de commandes",
    motsCles: ["CACES", "Préparation de commandes", "Piste sonore", "Transpalette", "Cadence", "Sécurité"],
    conseil: "Précisez vos CACES et vos outils (piste sonore, transpalette). Les offres logistiques citent la cadence et la sécurité : chiffrez vos commandes préparées par journée.",
    competences: ["Préparation et contrôle de commandes", "Utilisation de piste sonore / transpalette", "Respect des cadences", "Consignes de sécurité", "Gerbage et filmage"],
    sections: ["Expériences professionnelles", "CACES et habilitations", "Cadence et sécurité", "Formation"],
    erreurs: ["CACES non indiqué : c'est souvent un prérequis. Mentionnez le CACES 1A/1B selon le matériel utilisé.", "Cadence et sécurité absentes : chiffrez les commandes préparées par jour et rappelez le respect des consignes de sécurité."]
  },
  {
    slug: "electricien",
    nom: "électricien",
    motsCles: ["Lecture de plans", "Câblage", "Norme NF 15-100", "Habilitation électrique", "Dépannage", "Mise aux normes"],
    conseil: "Mentionnez vos habilitations et la norme appliquée (NF 15-100). Les offres du bâtiment citent le dépannage et la mise aux normes : décrivez vos chantiers et vos interventions.",
    competences: ["Lecture de plans et schémas", "Câblage et pose de canalisations", "Habilitation électrique (B0-V, BR)", "Dépannage et mise en service", "Respect de la norme NF 15-100"],
    sections: ["Expériences professionnelles", "Habilitations", "Chantiers réalisés", "Formation"],
    erreurs: ["Habilitation non indiquée : c'est un prérequis légal de sécurité. Mentionnez les habilitations (B0-V, BR, BC) et la norme NF 15-100.", "Chantiers décrits vaguement : « travaillé dans le bâtiment » ne suffit pas. Décrivez les types d'interventions et les mises aux normes."]
  }
]
