# Déploiement du site

Cible : VPS OVH existant, Docker + Traefik (CdC §5). Le site est 100 % statique :
l'image Docker ne sert que des fichiers via nginx.

## 1. Domaine et DNS

1. Domaine retenu : **`mon-cv-ats.fr`** — déjà configuré dans le projet
   (`docker-compose.yml`, `public/robots.txt`, sitemap).
2. DNS : enregistrer un A record `mon-cv-ats.fr` (et `www`) pointant vers l'IP du VPS,
   TTL 300. Ajouter aussi `jefe-umami-trafic.mon-cv-ats.fr` (même IP) pour
   l'analytics (voir §5).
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
NUXT_PUBLIC_UMAMI_SCRIPT_URL=https://jefe-umami-trafic.mon-cv-ats.fr/script.js
# UUID du site dans Umami : à remplir après la création du site dans le
# tableau de bord (voir §5). Vide = aucun tracker émis.
NUXT_PUBLIC_UMAMI_WEBSITE_ID=
# Identifiant du compte Cookiebot (data-cbid) : bandeau de consentement certifié.
# Le récupérer sur cookiebot.com (voir docs/adsense.md §5). Vide = aucun bandeau.
NUXT_PUBLIC_COOKIEBOT_ID=bdcebb15-fcec-4ac1-9c29-fadef19d394f
# Conteneur Google Tag Manager : destinataire du signal Consent Mode vers AdSense.
NUXT_PUBLIC_GTM_ID=GTM-WQBJFJNB
# Secrets analytics : générer avec openssl rand -hex 32 / openssl rand -hex 16
UMAMI_APP_SECRET=REMPLACER-par-openssl-rand-hex-32
UMAMI_DB_PASSWORD=REMPLACER-par-openssl-rand-hex-16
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
- [ ] Consentement : bandeau **Cookiebot** (Accept/Decline) affiché, choix stocké ;
      pubs affichées dans les deux cas, personnalisation selon le choix
      (Consent Mode — voir docs/adsense.md §5).
- [ ] Cookiebot → « Intégrations → Google » : transmission du consentement (Consent
      Mode) activée pour AdSense ; `NUXT_PUBLIC_COOKIEBOT_ID` renseigné.
- [ ] GTM chargé : `NUXT_PUBLIC_GTM_ID` renseigné, conteneur `GTM-WQBJFJNB` visible
      dans le head (Tag Assistant) — destinataire du signal Consent Mode.
- [ ] AdSense → « Paramètres → Validation du site » : soumettre le site
      (contenu + trafic minimum avant soumission, voir docs/adsense.md).
- [ ] Une fois les blocs AdSense créés : remplacer les slots placeholder
      (`0000000001`→`0000000004`, docs/adsense.md §3) et régénérer.
- [ ] `public/ads.txt` après approbation (docs/adsense.md §6).
- [ ] Analytics Umami : sous-domaine `jefe-umami-trafic.mon-cv-ats.fr` accessible,
      connexion admin OK, première pageview visible (voir §5).

## 4. Mises à jour

Chaque changement de contenu = régénération :

```bash
docker build --build-arg ... -t cv-ats . && docker compose up -d
```

Le site étant statique, aucune base de données n'est concernée par les mises à jour
de contenu. La base d'analytics (Umami) n'est touchée que lors des mises à jour du
conteneur `umami` (`docker compose pull umami && docker compose up -d umami`).

## 5. Analytics : Umami auto-hébergé

Tableau de bord de mesure d'audience hébergé sur le même VPS, sur un sous-domaine
dédié **`jefe-umami-trafic.mon-cv-ats.fr`** — non lié au site : aucun lien depuis
les pages, absent du sitemap et du robots.txt, réponses avec en-tête
`X-Robots-Tag: noindex, nofollow` (jamais indexé).

### Confidentialité (contrainte du projet : données anonymisées)

- Le tracker **ne dépose aucun cookie** → exempté de consentement (CNIL),
  pas de bandeau supplémentaire (contrairement à AdSense).
- L'**adresse IP n'est jamais stockée** : elle sert uniquement à la géolocalisation
  au pays et au filtrage des bots, puis est jetée (aucune colonne IP en base).
- L'identité de session est un **hash irréversible** (IP + user-agent + sel
  `APP_SECRET`) ; rien ne permet de rattacher des données à une personne.
- Données conservées par pageview : chemin de page, domaine de provenance,
  navigateur/OS/appareil, langue, pays, horodatage.
- **Telemetry désactivée** (`DISABLE_TELEMETRY=true`) : rien n'est envoyé aux
  serveurs Umami. La session replay / heatmap (opt-in) n'est pas activée.
- Les données sont conservées indéfiniment par défaut ; suppression manuelle
  possible depuis le tableau de bord ou en SQL sur `umami-db`.

### Mise en place (2 étapes : le site a besoin de l'UUID créé dans Umami)

1. DNS : A record `jefe-umami-trafic.mon-cv-ats.fr` → IP du VPS (§1).
2. `.env` : les variables analytics sont déjà dans le heredoc du §2
   (`NUXT_PUBLIC_UMAMI_SCRIPT_URL`, `NUXT_PUBLIC_UMAMI_WEBSITE_ID` vide,
   `UMAMI_APP_SECRET`, `UMAMI_DB_PASSWORD`).
3. `docker compose up -d --build` : les services `umami` + `umami-db` démarrent
   avec le site (la base n'est jamais exposée, réseau interne uniquement).
   Le tracker n'est pas encore émis (UUID manquant) — normal à cette étape.

### Première connexion + activation du tracker

1. Ouvrir `https://jefe-umami-trafic.mon-cv-ats.fr`.
2. Identifiants initiaux : **admin / umami** → changer le mot de passe
   immédiatement (Paramètres → Profile), puis activer le 2FA si souhaité.
3. Settings → Websites → **Add website** (hostname `mon-cv-ats.fr`).
4. Ouvrir le site dans le tableau de bord → section code de suivi :
   `<script defer src="…/script.js" data-website-id="UUID"></script>` →
   copier l'**UUID** (`data-website-id`).
5. `.env` du VPS : `NUXT_PUBLIC_UMAMI_WEBSITE_ID=<uuid>` puis
   `docker compose up -d --build cv-ats` (régénération du site avec le tracker).

### Intégration côté site

- Le tracker est injecté par `app/plugins/analytics.client.ts` (une seule fois,
  toutes pages), configuré au build via `NUXT_PUBLIC_UMAMI_SCRIPT_URL` +
  `NUXT_PUBLIC_UMAMI_WEBSITE_ID` (Dockerfile + docker-compose). Sans ces deux
  variables, aucun script n'est émis.
- Umami v3 attribue les pageviews par UUID (`data-website-id`) : apex et
  `www.mon-cv-ats.fr` sont automatiquement regroupés dans la même entrée.

### Vérification

- `curl -I https://jefe-umami-trafic.mon-cv-ats.fr` → 200 avec
  `X-Robots-Tag: noindex, nofollow`.
- Après régénération du site avec l'UUID : visiter `https://mon-cv-ats.fr` →
  une pageview apparaît dans le dashboard sous quelques secondes.
- `curl -s https://mon-cv-ats.fr/robots.txt` : aucune mention du sous-domaine.