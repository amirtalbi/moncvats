import tailwindcss from '@tailwindcss/postcss'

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
      // Chaque page definit son titre complet via useSeoMeta (pas de suffixe global).
      title: 'Générateur de CV ATS gratuit',
      link: [{ rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }],
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        {
          name: 'description',
          content:
            'Créez gratuitement un CV compatible ATS (Applicant Tracking System). Saisissez votre base une fois, adaptez-la à chaque offre, exportez un PDF au texte sélectionnable.'
        }
      ]
      // Le lien canonical est ajoute par page au deploiement (domaine reel).
    }
  },

  css: ['~/assets/css/main.css'],

  // Tailwind v4 : plugin PostCSS applique via la config Vite.
  vite: {
    css: {
      postcss: {
        plugins: [tailwindcss()]
      }
    }
  },

  typescript: {
    strict: true
  },

  // Aucune donnée serveur : tout est en localStorage côté client (CA7).
  ssr: true,

  // Clé éditeur AdSense, lue au build depuis NUXT_PUBLIC_ADSENSE_CLIENT (.env).
  // La clé éditeur n'est pas secrète (elle est de toute façon presente dans le
  // code source des pages). Sans valeur, aucun markup publicitaire n'est émis.
  runtimeConfig: {
    public: {
      adSenseClient: process.env.NUXT_PUBLIC_ADSENSE_CLIENT ?? ''
    }
  }
})