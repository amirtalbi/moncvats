<script lang="ts">
export default { name: 'GuideCvAts' }
</script>

<script setup lang="ts">
useSeoMeta({
  title: 'Qu’est-ce qu’un CV ATS ? Le guide complet (2026)',
  description:
    'Comprenez comment fonctionnent les Applicant Tracking Systems et construisez un CV qui passe le filtrage automatique : structure, mots-clés, mise en forme et export PDF.'
})

const faq = [
  {
    question: 'Qu’est-ce qu’un ATS (Applicant Tracking System) ?',
    answer:
      'Un ATS est un logiciel utilisé par les recruteurs pour trier automatiquement les candidatures. Il lit le texte du CV, extrait des données (expérience, compétences, formation) et compare le profil à l’offre. Un CV mal structuré peut être rejeté avant même qu’un humain ne le lise.'
  },
  {
    question: 'Comment savoir si mon CV passe les ATS ?',
    answer:
      'Un CV ATS utilise une seule colonne, des titres de section standards, des dates au format MM/AAAA, des puces simples et du texte sélectionnable (pas d’image ni de tableau). Collez votre CV dans un parseur ou testez-le avec notre extracteur de mots-clés pour vérifier qu’il lit bien vos informations.'
  },
  {
    question: 'Faut-il éviter les images et les colonnes ?',
    answer:
      'Oui. Les photos, logos, icônes et mises en page en colonnes empêchent la plupart ATS de lire le document. Le texte doit être brut, linéaire et copiable. C’est la base d’un CV compatible ATS.'
  },
  {
    question: 'Comment adapter mon CV à chaque offre ?',
    answer:
      'Reproduisez les mots-clés de l’offre quand ils sont vrais (compétences, outils, intitulés de poste). Notre outil d’extraction de mots-clés liste ceux que l’offre contient ; incluez-les dans votre base puis adaptez la sélection offre par offre.'
  }
]

const faqJsonLd = JSON.stringify({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faq.map((f) => ({
    '@type': 'Question',
    name: f.question,
    acceptedAnswer: { '@type': 'Answer', text: f.answer }
  }))
})

useHead({
  script: [{ type: 'application/ld+json', innerHTML: faqJsonLd }]
})
</script>

<template>
  <div class="mx-auto max-w-3xl px-4 py-10">
    <nav class="text-sm text-gray-500">
      <NuxtLink to="/" class="hover:underline">Accueil</NuxtLink>
      <span class="mx-1">/</span>
      <span>Guides</span>
    </nav>

    <h1 class="mt-4 text-3xl font-bold">Qu’est-ce qu’un CV ATS ? Le guide complet</h1>
    <p class="mt-3 text-gray-700">
      La plupart des grandes entreprises et cabinets de recrutement filtrent les candidatures avec un
      <strong>ATS</strong> (Applicant Tracking System) avant toute lecture humaine. Ce guide vous
      explique comment il lit un CV et comment structurer le vôtre pour ne pas être écarté.
    </p>

    <h2 class="mt-8 text-xl font-bold">Comment fonctionnent les ATS ?</h2>
    <p class="mt-2 text-gray-700">
      Un ATS convertit votre CV en texte, extrait des champs (coordonnées, expériences, formations,
      compétences) et les compare aux critères de l’offre. Il attribue souvent un score de
      correspondance. Si le document est une image, un tableau ou une mise en page complexe,
      l’extraction échoue et le score s’effondre.
    </p>

    <h2 class="mt-8 text-xl font-bold">La structure qui passe</h2>
    <ul class="mt-3 list-disc space-y-2 pl-5 text-gray-700">
      <li><strong>Une seule colonne</strong> : le flux de lecture doit rester linéaire.</li>
      <li><strong>Titres de section standards</strong> : « Expérience », « Formation », « Compétences ».</li>
      <li><strong>Dates au format MM/AAAA</strong> : lisible et comparable par les filtres.</li>
      <li><strong>Puces simples</strong> avec des verbes d’action et des résultats chiffrés.</li>
      <li><strong>Texte sélectionnable</strong> : pas de photo, pas d’icône, pas de tableau.</li>
      <li><strong>Intitulé de poste exact</strong> en titre : les ATS filtrent d’abord sur le titre.</li>
    </ul>

    <h2 class="mt-8 text-xl font-bold">Les mots-clés, nerf de la guerre</h2>
    <p class="mt-2 text-gray-700">
      Reprenez le vocabulaire de l’offre quand il est vrai : compétences techniques, outils,
      certifications, intitulés. Notre
      <NuxtLink to="/editeur" class="text-emerald-700 font-semibold hover:underline">
        extracteur de mots-clés
      </NuxtLink>
      analyse une offre collée et liste les termes à inclure. Pour la structure type d’un CV, voir
      le <NuxtLink to="/modele-cv-ats" class="text-emerald-700 font-semibold hover:underline">modèle de CV ATS</NuxtLink>.
    </p>

    <h2 class="mt-8 text-xl font-bold">Export PDF</h2>
    <p class="mt-2 text-gray-700">
      Un PDF au texte sélectionnable (pas un scan) est indispensable. L’éditeur génère un PDF A4
      propre, limité à deux pages, prêt pour les ATS.
    </p>

    <h2 class="mt-8 text-xl font-bold">Questions fréquentes</h2>
    <div class="mt-3 space-y-4">
      <div v-for="f in faq" :key="f.question" class="rounded-lg border border-gray-200 p-4">
        <h3 class="font-semibold">{{ f.question }}</h3>
        <p class="mt-1 text-gray-700">{{ f.answer }}</p>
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
        to="/guides/erreurs-cv-ats"
        class="ml-3 inline-block text-sm font-semibold text-emerald-700 hover:underline"
      >
        Voir les 7 erreurs qui rejettent un CV →
      </NuxtLink>
    </div>
  </div>
</template>