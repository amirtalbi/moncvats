# --- Build statique Nuxt 4 ---
FROM node:24-alpine AS build
WORKDIR /app
# Cle AdSense passee au build (le .env est gitignore, donc absent du contexte git) :
#   docker build --build-arg NUXT_PUBLIC_ADSENSE_CLIENT=ca-pub-XXXXXXXXXXXXXXXX .
ARG NUXT_PUBLIC_ADSENSE_CLIENT=""
ENV NUXT_PUBLIC_ADSENSE_CLIENT=$NUXT_PUBLIC_ADSENSE_CLIENT
# Domaine reel pour le sitemap genere au prebuild :
#   docker build --build-arg SITE_URL=https://votre-domaine.fr .
ARG SITE_URL=""
ENV SITE_URL=$SITE_URL
# URL du tracker Umami auto-heberge (sous-domaine analytics).
# Sans valeur, aucun script d'analyse n'est emis dans les pages statiques :
#   docker build --build-arg NUXT_PUBLIC_UMAMI_SCRIPT_URL=https://jefe-umami-trafic.mon-cv-ats.fr/script.js .
ARG NUXT_PUBLIC_UMAMI_SCRIPT_URL=""
ENV NUXT_PUBLIC_UMAMI_SCRIPT_URL=$NUXT_PUBLIC_UMAMI_SCRIPT_URL
# Identifiant du site dans Umami (UUID copie depuis le tableau de bord apres
# creation du site — voir DEPLOY.md §5). Sans valeur, le tracker n'est pas emis.
ARG NUXT_PUBLIC_UMAMI_WEBSITE_ID=""
ENV NUXT_PUBLIC_UMAMI_WEBSITE_ID=$NUXT_PUBLIC_UMAMI_WEBSITE_ID
# Identifiant du compte Cookiebot (data-cbid) pour le bandeau de consentement
# certifie. Sans valeur, aucun bandeau n'est emis — voir docs/adsense.md §5.
ARG NUXT_PUBLIC_COOKIEBOT_ID=""
ENV NUXT_PUBLIC_COOKIEBOT_ID=$NUXT_PUBLIC_COOKIEBOT_ID
# Conteneur Google Tag Manager (destinataire du signal Consent Mode vers AdSense).
#   docker build --build-arg NUXT_PUBLIC_GTM_ID=GTM-XXXXXXXX .
ARG NUXT_PUBLIC_GTM_ID=""
ENV NUXT_PUBLIC_GTM_ID=$NUXT_PUBLIC_GTM_ID
COPY package.json package-lock.json* ./
RUN npm ci --no-audit --no-fund
COPY . .
RUN npm run generate

# --- Serving statique : nginx ---
FROM nginx:1.27-alpine
COPY --from=build /app/.output/public /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80