<script lang="ts">
export default { name: 'ExemplesCv' }
</script>

<script setup lang="ts">
import { METIERS } from '~/data/metiers'

useSeoMeta({
  title: 'Exemples de CV ATS par métier — à adapter gratuitement',
  description:
    "Des exemples de CV compatibles ATS par métier : structure, puces et mots-clés à reproduire, puis adapter gratuitement dans l'éditeur."
})

// Exemples fictifs et anonymisés (aucune donnée réelle) : inspiration de structure.
const EXEMPLES = [
  {
    slug: 'developpeur-fullstack',
    titre: 'Développeur fullstack senior',
    puces: [
      "Conception et exposition d'API REST Node.js / PostgreSQL pour un SaaS B2B.",
      'Mise en place du CI/CD (Docker, GitLab CI) et couverture de tests.',
      'Collaboration agile avec le produit : discovery, livraison, métriques.'
    ]
  },
  {
    slug: 'comptable',
    titre: 'Comptable général',
    puces: [
      'Tenue complète de la comptabilité fournisseurs, clients et général.',
      'Préparation des liasses fiscales et des déclarations de TVA.',
      'Rapprochements bancaires mensuels sous Sage et Excel.'
    ]
  },
  {
    slug: 'aide-soignant',
    titre: 'Aide-soignant en EHPAD',
    puces: [
      "Soins d'hygiène et de confort auprès de 20 résidents.",
      'Mise à jour du dossier de soins et transmission aux équipes.',
      'Accompagnement des publics dépendants dans le respect des protocoles.'
    ]
  },
  {
    slug: 'chauffeur-livreur',
    titre: 'Chauffeur-livreur urbain',
    puces: [
      'Tournée urbaine de 40 colis par jour avec respect des créneaux.',
      'Chargement, arrimage et contrôle des commandes (CACES 3).',
      'Relation client et preuve de livraison sur application GPS.'
    ]
  },
  {
    slug: 'vendeur',
    titre: 'Vendeur conseil',
    puces: [
      'Conseil client et vente additionnelle en magasin de sport.',
      'Mise en avant des promotions et animation du stand.',
      "Atteinte des objectifs mensuels de chiffre d'affaires."
    ]
  },
  {
    slug: 'electricien',
    titre: 'Électricien du bâtiment',
    puces: [
      'Installations conformes NF 15-100 en résidentiel et tertiaire.',
      "Dépannage électrique et mise aux normes d'installations existantes.",
      "Lecture de plans et câblage d'armoires divisionnaires."
    ]
  }
]

const jsonLd = JSON.stringify({
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  itemListElement: EXEMPLES.map((e, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: `CV ATS ${e.titre}`,
    url: `https://mon-cv-ats.fr/cv-ats-${e.slug}`
  }))
})

useHead({
  script: [{ type: 'application/ld+json', innerHTML: jsonLd }]
})

function meta(slug: string) {
  return METIERS.find((m) => m.slug === slug)
}
</script>

<template>
  <div class="mx-auto max-w-4xl px-4 py-10">
    <h1 class="text-3xl font-bold">Exemples de CV ATS par métier</h1>
    <p class="mt-3 text-gray-700">
      Des exemples <strong>fictifs et anonymisés</strong> pour inspiration : structure, puces et
      mots-clés à reproduire, puis à adapter à votre parcours. Chaque exemple renvoie vers son
      modèle métier et vers l'éditeur gratuit.
    </p>

    <div class="mt-8 grid gap-4 sm:grid-cols-2">
      <div v-for="e in EXEMPLES" :key="e.slug" class="rounded-lg border border-gray-200 bg-white p-4">
        <h2 class="font-semibold">{{ e.titre }}</h2>
        <ul class="mt-2 list-disc space-y-1 pl-5 text-sm text-gray-700">
          <li v-for="p in e.puces" :key="p">{{ p }}</li>
        </ul>
        <div class="mt-3 flex flex-wrap gap-1">
          <span
            v-for="mot in meta(e.slug)?.motsCles ?? []"
            :key="mot"
            class="rounded-full bg-emerald-100 px-2 py-0.5 text-xs text-emerald-800"
          >
            {{ mot }}
          </span>
        </div>
        <div class="mt-3 flex gap-3 text-sm">
          <NuxtLink :to="`/cv-ats-${e.slug}`" class="font-semibold text-emerald-700 hover:underline">
            Voir le modèle →
          </NuxtLink>
          <NuxtLink to="/editeur" class="font-semibold text-emerald-700 hover:underline">
            Créer un CV
          </NuxtLink>
        </div>
      </div>
    </div>

    <div class="mt-8 rounded-lg border border-emerald-200 bg-emerald-50 p-4">
      <NuxtLink
        to="/editeur"
        class="inline-block rounded-md bg-emerald-700 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-800"
      >
        Créer mon CV ATS gratuit
      </NuxtLink>
      <NuxtLink
        to="/guides/cv-ats"
        class="ml-3 inline-block text-sm font-semibold text-emerald-700 hover:underline"
      >
        Guide : qu'est-ce qu'un CV ATS ? →
      </NuxtLink>
    </div>
  </div>
</template>