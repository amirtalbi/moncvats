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

## Déploiement (Docker + Traefik)

```bash
SITE_URL=https://votre-domaine.fr node scripts/generate-sitemap.mjs
docker compose up -d --build
```

Adapter `cv-ats.example.com` dans `docker-compose.yml`, `nuxt.config.ts`,
`public/robots.txt` et le sitemap. Analytics : brancher Plausible/Umami (sans cookies)
avant le footer si besoin.