# Déploiement du site

Cible : VPS OVH existant, Docker + Traefik (CdC §5). Le site est 100 % statique :
l'image Docker ne sert que des fichiers via nginx.

## 1. Domaine et DNS

1. Domaine retenu : **`mon-cv-ats.fr`** — déjà configuré dans le projet
   (`docker-compose.yml`, `public/robots.txt`, sitemap).
2. DNS : enregistrer un A record `mon-cv-ats.fr` (et `www`) pointant vers l'IP du VPS,
   TTL 300.
3. En cas de changement de domaine, remplacer `mon-cv-ats.fr` dans :
   - `public/robots.txt` (ligne Sitemap) ;
   - `docker-compose.yml` (règle Traefik `Host(...)`) ;
   - la commande de build ci-dessous (`SITE_URL`).

## 2. Build et publication sur le VPS

```bash
# Sur le VPS, dans le dossier du projet
git clone <repo> && cd ats        # ou copie du dossier local

# 1. Fichier .env sur le VPS (charge automatiquement par docker compose) :
cat > .env <<'EOF'
NUXT_PUBLIC_ADSENSE_CLIENT=ca-pub-3447912239358738
SITE_URL=https://mon-cv-ats.fr
EOF

# 2. Build + demarrage (le reseau infra-network est cree par la stack Traefik)
docker compose up -d --build
```

Le compose utilise :
- le resolver ACME **`le`** de ton Traefik (`certresolver=le`, http challenge sur `web`) ;
- le reseau **`infra-network`** (externe, cree par ta stack Traefik) ;
- un redirect HTTP → HTTPS permanent pour `mon-cv-ats.fr` et `www.mon-cv-ats.fr`.

Vérifier : `curl -I https://mon-cv-ats.fr` puis le dashboard Traefik
(`traefik.localhost`) pour voir le router `cv-ats`.

## 3. Checklist post-publication

- [ ] `https://domaine/sitemap.xml` et `/robots.txt` accessibles, domaine correct.
- [ ] Pages SEO indexables testées une par une (`/`, `/modele-cv-ats`, `/cv-ats-*`).
- [ ] `/editeur` renvoie bien `noindex, nofollow` (vérifiable dans le head).
- [ ] Consentement : bandeau affiché, choix stocké, pubs uniquement après acceptation.
- [ ] AdSense → « Paramètres → Validation du site » : soumettre le site
      (contenu + trafic minimum avant soumission, voir docs/adsense.md).
- [ ] Une fois les blocs AdSense créés : remplacer les slots placeholder
      (`0000000001`→`0000000004`, docs/adsense.md §3) et régénérer.
- [ ] `public/ads.txt` après approbation (docs/adsense.md §6).
- [ ] analytics optionnelle : Plausible/Umami self-hosted sur le même VPS
      (sans cookies, donc pas de bannière supplémentaire).

## 4. Mises à jour

Chaque changement de contenu = régénération :

```bash
docker build --build-arg ... -t cv-ats . && docker compose up -d
```

Le site étant statique, aucun redémarrage applicatif ni base de données.