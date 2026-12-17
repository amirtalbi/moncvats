/**
 * Vocabulaire de mots-clés pour l'extraction depuis une offre d'emploi (F2).
 * Liste statique, sans IA ni lemmatisation (cf. §3.1 et §11 du CdC).
 * Chaque entrée est comparée au texte de l'offre après normalisation.
 */

export const KEYWORD_VOCABULARY: string[] = [
  // Langages
  'javascript', 'typescript', 'java', 'python', 'php', 'c#', 'c++', 'c', 'go',
  'golang', 'rust', 'kotlin', 'swift', 'ruby', 'scala', 'sql', 'bash', 'html', 'css',
  // Frontend
  'react', 'react.js', 'vue', 'vue.js', 'nuxt', 'angular', 'svelte', 'next',
  'next.js', 'tailwind', 'bootstrap', 'sass', 'scss', 'webpack', 'vite', 'jquery',
  // Backend
  'node', 'node.js', 'nodejs', 'express', 'nestjs', 'django', 'flask', 'spring',
  'spring boot', 'laravel', 'symfony', 'rails', 'ruby on rails', '.net', 'asp.net',
  'fastapi', 'graphql', 'rest', 'api', 'microservices', 'rabbitmq', 'kafka',
  // Bases de données
  'mysql', 'postgresql', 'postgres', 'mongodb', 'redis', 'elasticsearch',
  'oracle', 'sqlite', 'mariadb', 'dynamodb', 'cassandra',
  // Cloud / DevOps
  'aws', 'gcp', 'azure', 'docker', 'kubernetes', 'k8s', 'terraform', 'ansible',
  'jenkins', 'gitlab', 'github', 'gitlab ci', 'github actions', 'ci/cd', 'ci cd',
  'devops', 'linux', 'nginx', 'apache', 'serverless', 'lambda', 'vmware',
  // Mobile
  'android', 'ios', 'flutter', 'react native', 'xamarin',
  // Tests / qualité
  'jest', 'vitest', 'cypress', 'playwright', 'selenium', 'junit', 'phpunit',
  'tdd', 'qa', 'tests', 'recette',
  // Méthodes / transversal
  'agile', 'scrum', 'kanban', 'devops culture', 'git', 'code review', 'microservice',
  'architecture', 'scalabilite', 'securite', 'performance', 'optimisation',
  'clean code', 'solid', 'design pattern', 'ux', 'ui', 'accessibilite', 'seo',
  // Data
  'data', 'machine learning', 'ml', 'ia', 'deep learning', 'nlp', 'etl',
  'datawarehouse', 'power bi', 'tableau', 'spark', 'pandas', 'numpy', 'airflow',
  // Gestion produit / projet
  'product owner', 'product manager', 'backlog', 'user story', ' roadmap',
  'jira', 'confluence', 'trello', 'notion', 'slack', 'scrum master',
  // Soft skills courants
  'autonomie', 'communication', 'rigueur', 'proactivite', 'travail en equipe',
  'leadership', 'mentoring', 'gestion de projet', 'bilingue', 'anglais'
]

/**
 * Groupes de synonymes : si la base contient l'un des membres du groupe,
 * un terme du même groupe est considéré « couvert ».
 */
export const SYNONYM_GROUPS: string[][] = [
  ['javascript', 'js'],
  ['typescript', 'ts'],
  ['node', 'node.js', 'nodejs'],
  ['react', 'react.js'],
  ['vue', 'vue.js'],
  ['next', 'next.js'],
  ['postgres', 'postgresql'],
  ['k8s', 'kubernetes'],
  ['ci/cd', 'ci cd', 'gitlab ci', 'github actions'],
  ['golang', 'go'],
  ['c#', 'csharp'],
  ['ml', 'machine learning'],
  ['ia', 'ai', 'intelligence artificielle'],
  ['product manager', 'product owner'],
  ['scrum', 'agile'],
  ['django', 'flask']
]