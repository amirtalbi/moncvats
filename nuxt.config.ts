import tailwindcss from '@tailwindcss/postcss'
import { METIERS } from './app/data/metiers'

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
        // Pages métier dérivées de la source unique (app/data/metiers.ts).
        ...METIERS.map((m) => `/cv-ats-${m.slug}`),
        '/testeur-ats',
        '/guides/cv-ats',
        '/guides/erreurs-cv-ats',
        '/exemples',
        '/a-propos',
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
  //
  // Analytics Umami auto-hébergée : URL du tracker + identifiant du site (UUID
  // affiché dans le tableau de bord), lus au build depuis NUXT_PUBLIC_UMAMI_SCRIPT_URL
  // et NUXT_PUBLIC_UMAMI_WEBSITE_ID (.env). Sans ces deux valeurs, aucun script
  // n'est émis.
  //
  // Cookiebot (CMP certifie) : identifiant du compte (data-cbid), lu au build
  // depuis NUXT_PUBLIC_COOKIEBOT_ID (.env). Sans valeur, aucun bandeau de
  // consentement n'est emis — voir docs/adsense.md §5.
  runtimeConfig: {
    public: {
      adSenseClient: process.env.NUXT_PUBLIC_ADSENSE_CLIENT ?? '',
      umamiScriptUrl: process.env.NUXT_PUBLIC_UMAMI_SCRIPT_URL ?? '',
      umamiWebsiteId: process.env.NUXT_PUBLIC_UMAMI_WEBSITE_ID ?? '',
      cookiebotId: process.env.NUXT_PUBLIC_COOKIEBOT_ID ?? '',
      gtmId: process.env.NUXT_PUBLIC_GTM_ID ?? ''
    }
  }
})