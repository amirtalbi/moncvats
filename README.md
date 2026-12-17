# Générateur de CV ATS

Application statique (Nuxt 4) qui produit des CV compatibles ATS à partir d'une base
réutilisable : saisie une fois, adaptation par offre, export PDF au texte sélectionnable.
Aucun compte, aucune donnée serveur — tout est stocké dans le navigateur (localStorage).

## Fonctionnalités (CdC v1.0)

- **F1** Saisie de la base CV : profil, expériences (missions + tags), formations,
  compétences catégorisées avec tags.
- **F2** Sélection par offre : collage du texte, extraction de mots-clés par comparaison
  avec les tags/compétences de la base (liste statique, sans IA), trouvés/manquants,
  cases à cocher pour inclure/exclure chaque élément.
- **F3** Aperçu temps réel en mise en page ATS (une colonne, sections standards).
- **F4** Export PDF jsPDF côté client : texte réel sélectionnable, Helvetica,
  `Prenom-Nom-Poste.pdf`, 2 pages maximum avec avertissement.
- **F5** Persistance localStorage + export/import JSON.

## Contraintes ATS respectées

Une seule colonne, pas d'images/icônes/graphiques, coordonnées dans le corps,
titres de sections standards, dates `MM/AAAA`, puces simples, PDF au texte réel.

## Publicités (AdSense)

Emplacements sur les pages SEO uniquement, jamais dans l'éditeur. Sans
`NUXT_PUBLIC_ADSENSE_CLIENT` au build, rien n'est émis. Bandeau de consentement minimal
(à remplacer par un CMP certifié en production). Voir `docs/adsense.md`.

## Développement

```bash
npm install
npm run dev        # http://localhost:3000
```

## Build statique + tests des critères d'acceptation

```bash
npm run generate   # génère .output/public (prerender de toutes les pages SEO)
npm run preview    # sert le build
```

CA1–CA5 se testent dans l'éditeur : export PDF (copier-coller le texte), rechargement
de page (base conservée), export/import JSON. CA6 : Lighthouse sur les pages indexables.
CA7 : vérifier dans l'onglet Réseau qu'aucune requête de données n'est faite pour l'éditeur.
CA8 : pages `/mentions-legales` et `/confidentialite`.

### Tests automatisés du noyau

```bash
npx tsx scripts/test-core.ts    # dates, slugs, mots-clés, PDF (1 page, nom de fichier)
npx tsx scripts/test-store.ts   # store Pinia : export/import JSON, sélection, reset
```

Les rapports Lighthouse sont générés dans `scripts/lighthouse/` via le MCP
chrome-devtools (`lighthouse_audit`).

## Déploiement (Docker + Traefik)

```bash
docker compose up -d --build
```

Le domaine `mon-cv-ats.fr` est déjà configuré (`docker-compose.yml`, `robots.txt`,
sitemap généré au prebuild via `scripts/generate-sitemap.mjs`). En cas de changement
de domaine, remplacer cette valeur aux trois endroits et passer `SITE_URL` au build
Docker. Analytics : brancher Plausible/Umami (sans cookies) si besoin.