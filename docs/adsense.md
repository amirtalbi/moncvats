# Intégration Google AdSense

## 1. Obtenir les identifiants

1. Créer un compte [AdSense](https://www.adsense.com) et soumettre le site à validation.
2. Récupérer :
   - la **clé éditeur** (`ca-pub-XXXXXXXXXXXXXXXX`) ;
   - un **bloc d'annonces** et son **slot id** (ex. `1234567890`) par emplacement.

## 2. Configurer le projet

Créer un fichier `.env` à la racine (jamais commité) :

```bash
NUXT_PUBLIC_ADSENSE_CLIENT=ca-pub-XXXXXXXXXXXXXXXX
```

Puis régénérer le site (la clé est injectée au build via runtimeConfig, côté client) :

```bash
npm run generate
```

Sans `NUXT_PUBLIC_ADSENSE_CLIENT`, aucun script, aucun bandeau et aucun `<ins>` n'est émis :
le site reste exactement identique au MVP.

## 3. Remplacer les slot ids

Les emplacements actuels utilisent des slots placeholder (`0000000001` à `0000000004`) :

| Fichier | Emplacement |
|---|---|
| `app/pages/index.vue` | entre « Pourquoi un CV ATS ? » et « Comment ça marche ? » |
| `app/pages/modele-cv-ats.vue` | avant « Exemple de CV ATS » |
| `app/pages/cv-ats-developpeur.vue` | avant « Exemple de CV développeur » |
| `app/pages/cv-ats-[metier].vue` | avant « Exemple de structure ATS » |

Remplacer chaque `slot="000000000X"` par le slot id réel du bloc AdSense.

## 4. Règles à respecter (politique AdSense)

- **Jamais dans l'éditeur** (`/editeur`) : aucune publicité sur le parcours de création
  (exigence du CdC §10 et bonne pratique de conversion).
- Pas de publicité au-dessus du contenu principal ni en trop grand nombre :
  un emplacement par page suffit au MVP.
- Le bandeau de consentement (`AdConsentBar`) doit rester visible tant que le choix
  n'est pas fait ; le script n'est chargé qu'après acceptance.

## 5. Consentement / RGPD (important)

Le bandeau minimal livré ici stocke le choix dans le localStorage. Pour la production
dans l'Union européenne, AdSense exige un **CMP certifié** (ex. Google Consent Mode via
Ranking/Iubenda, Criteo, Cookiebot…) qui :

- bloque le script AdSense tant que le consentement n'est pas donné ;
- transmet le état de consentement via `gtag`/Consent Mode ;
- documente les finalités dans la politique de confidentialité.

Quand vous branchez un CMP : remplacer `AdConsentBar.vue` par le bandeau du CMP et
appeler `loadAdSenseScript()` uniquement via son callback de consentement.

## 6. ads.txt

Une fois le site validé, ajouter `public/ads.txt` :

```
google.com, pub-XXXXXXXXXXXXXXXX, DIRECT, f08c47fec0942fa
```

## 6bis. Docker / déploiement

La clé est lue au **build** (fichier `.env` ou variable d'environnement du processus
de build). Pour l'image Docker, passer la clé au build :

```yaml
# docker-compose.yml
services:
  cv-ats:
    build:
      context: .
      args: {}          # ou copier le .env dans le contexte de build
    environment:
      # inutile au runtime : le site est statique, la clé est bakee au build
      NUXT_PUBLIC_ADSENSE_CLIENT: ca-pub-XXXXXXXXXXXXXXXX
```

Le Dockerfile expose `ARG NUXT_PUBLIC_ADSENSE_CLIENT` (et `ARG SITE_URL` pour le
sitemap). `docker-compose.yml` lit ces valeurs depuis le fichier `.env` du projet
(chargé automatiquement par compose). Avec un build Docker manuel :

```bash
docker build \
  --build-arg NUXT_PUBLIC_ADSENSE_CLIENT=ca-pub-XXXXXXXXXXXXXXXX \
  --build-arg SITE_URL=https://votre-domaine.fr \
  -t cv-ats .
```

Changer la clé impose de régénérer le site (`npm run generate` / rebuild de l'image).
Voir `DEPLOY.md` pour la procédure complète.

## 7. Test

```bash
NUXT_PUBLIC_ADSENSE_CLIENT=ca-pub-0000000000000000 npm run dev
```

Le bandeau apparaît, « Accepter » charge le script et affiche les `<ins>` ;
« Refuser » ne charge rien. Avec un slot id invalide, AdSense n'affiche pas d'annonce
(marqueur d'espace réservé) — normal tant que les blocs ne sont pas créés côté Google.