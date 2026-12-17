export default defineNuxtConfig({
  compatibilityDate: '2026-12-17',
  devtools: { enabled: false },

  modules: ['@pinia/nuxt'],

  // Génération statique : SEO complet, déploiement simple (Docker/Nginx).
  nitro: {
    prerender: {
      routes: [
        '/',
        '/modele-cv-ats',
        '/cv-ats-developpeur',
        '/cv-ats-developpeur-backend',
        '/cv-ats-developpeur-frontend',
        '/cv-ats-developpeur-fullstack',
        '/cv-ats-data-analyst',
        '/cv-ats-devops',
        '/cv-ats-chef-projet',
        '/cv-ats-product-manager',
        '/cv-ats-qa-testeur',
        '/mentions-legales',
        '/confidentialite'
      ]
    }
  },

  app: {
    head: {
      htmlAttrs: { lang: 'fr' },
      titleTemplate: '%s — Générateur de CV ATS gratuit',
      title: 'Générateur de CV ATS gratuit',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        {
          name: 'description',
          content:
            'Créez gratuitement un CV compatible ATS (Applicant Tracking System). Saisissez votre base une fois, adaptez-la à chaque offre, exportez un PDF au texte sélectionnable.'
        }
      ],
      link: [{ rel: 'canonical', href: 'https://cv-ats.example.com/' }]
    }
  },

  css: ['~/assets/css/main.css'],

  typescript: {
    strict: true
  },

  // Aucune donnée serveur : tout est en localStorage côté client (CA7).
  ssr: true
})