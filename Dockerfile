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
COPY package.json package-lock.json* ./
RUN npm ci --no-audit --no-fund
COPY . .
RUN npm run generate

# --- Serving statique : nginx ---
FROM nginx:1.27-alpine
COPY --from=build /app/.output/public /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80