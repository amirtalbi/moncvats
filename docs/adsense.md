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
- Le consentement est géré par **Cookiebot** (CMP certifié, voir §5) : son bandeau
  Accept/Decline s'affiche tant que le choix n'est pas fait. Le script AdSense est
  chargé dans tous les cas ; Cookiebot décide de son exécution et de la
  personnalisation des annonces.

## 5. Consentement / RGPD — Cookiebot (CMP certifié)

Le consentement est géré par **Cookiebot**, un CMP certifié (IAB TCF / politique UE
de Google). Son script est placé dans le **head statique** par `useHead` (app.vue) —
pas injecté après coup — pour que le scanner Cookiebot le détecte. Attributs
`data-cbid` (identifiant du compte, `NUXT_PUBLIC_COOKIEBOT_ID`) et
`data-blockingmode="auto"`.

- Cookiebot affiche son **bandeau Accept/Decline** (2 choix), stocke le consentement
  et **transmet l'état à Google via le Consent Mode v2**. Le signal est reçu par le
  conteneur **Google Tag Manager** (`NUXT_PUBLIC_GTM_ID`, chargé dans le head par
  app.vue) qui le transmet à AdSense — intégration Google à activer dans le tableau de
  bord Cookiebot.
- **Accepté** : `ad_storage`/`ad_personalization` = `granted` → AdSense dépose des
  cookies et personnalise les annonces.
- **Refusé (Decline)** : `ad_storage`/`ad_personalization` = `denied` → Google sert des
  **pubs non personnalisées** (contextuelles, IP tronquées). Selon le blocage
  Cookiebot (`blockingmode="auto"`), il peut aussi ne pas charger AdSense du tout —
  à vérifier dans le tableau de bord (catégorie du script publicitaire).
- **Aucun choix** : consentement par défaut `denied` → comportement limité.

### Mise en place

1. Compte sur cookiebot.com (offre gratuite) → ajouter le domaine `mon-cv-ats.fr` →
   récupérer le **CookieID** (`data-cbid`).
2. `NUXT_PUBLIC_COOKIEBOT_ID=<cookieid>` dans `.env` (voir `.env.example`).
3. `NUXT_PUBLIC_GTM_ID=<GTM-XXXXXXX>` dans `.env` : conteneur Google Tag Manager qui
   reçoit le signal Consent Mode et le transmet à AdSense (tagmanager.google.com).
4. Cookiebot → **Intégrations → Google** : activer la transmission du consentement
   (Consent Mode) pour AdSense.
5. Bandeau en **Accept/Decline** (2 options) — correspond au choix tout-ou-rien.

> Le bandeau maison précédent (`AdConsentBar` + Consent Mode manuel) a été retiré :
> Cookiebot le remplace (bandeau certifié). Le conteneur GTM est remis comme simple
> destinataire du signal Consent Mode — pas de logique de consentement dans GTM.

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

Avec `NUXT_PUBLIC_COOKIEBOT_ID` renseigné, le bandeau Cookiebot (Accept/Decline)
apparaît. Le script AdSense est chargé dans les deux cas ; le choix Cookiebot pilote
la personnalisation (Consent Mode). Avec un slot id invalide, AdSense n'affiche pas
d'annonce (marqueur d'espace réservé) — normal tant que les blocs ne sont pas créés
côté Google. Pour vérifier : l'onglet Network (`consent.cookiebot.com`,
`pagead2.googlesyndication.com`) ou **Tag Assistant** ; le tableau de bord Cookiebot
affiche aussi l'état de consentement.