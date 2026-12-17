<script lang="ts">
export default { name: 'GuideErreursCvAts' }
</script>

<script setup lang="ts">
useSeoMeta({
  title: 'Les 7 erreurs qui font rejeter un CV par les ATS',
  description:
    'Photo, colonnes, titres non standards, mots-clés absents… Voici les seven erreurs qui bloquent un CV dans les Applicant Tracking Systems, et comment les corriger gratuitement.'
})

const erreurs = [
  {
    titre: 'Un CV-image ou un PDF scanné',
    texte:
      'Si votre CV est une photo ou un scan, l’ATS ne peut pas extraire le texte : la candidature est écartée d’office. Utilisez toujours un PDF au texte sélectionnable.'
  },
  {
    titre: 'Une mise en page en colonnes ou décorative',
    texte:
      'Deux colonnes, encadrés, icônes et tableaux cassent le flux de lecture. Le filtrage ATS attend un document linéaire, une seule colonne.'
  },
  {
    titre: 'Des titres de section non standards',
    texte:
      '« Mon parcours » ou « Ce que j’ai appris » ne sont pas reconnus. Préférez les intitulés attendus : Expérience, Formation, Compétences.'
  },
  {
    titre: 'Des dates ambiguës ou non standards',
    texte:
      'Les filtres comparent des intervalles. Utilisez le format MM/AAAA (ex. 03/2023 – 08/2026) plutôt que « 2023 » ou « depuis 2023 ».'
  },
  {
    titre: 'L’absence de mots-clés de l’offre',
    texte:
      'Si l’offre cite « Docker » ou « CACES » et que votre CV ne les contient pas, le score de correspondance chute. Reprenez le vocabulaire de l’offre quand il est vrai.'
  },
  {
    titre: 'Un intitulé de poste qui ne correspond pas',
    texte:
      'Les ATS filtrent d’abord sur le titre. Si vous postulez à une offre « développeur fullstack », votre titre doit le refléter littéralement.'
  },
  {
    titre: 'Un PDF illisible ou corrompu',
    texte:
      'Un fichier malformed ou trop lourd peut échouer au parsing. Testez en copiant-collant le contenu : s’il se lit en texte brut, l’ATS le lira aussi.'
  }
]

const faq = [
  {
    question: 'Combien de pages pour un CV ATS ?',
    answer:
      'Deux pages maximum, une page pour un profil junior. Au-delà, les ATS tronquent souvent et les recruteurs abandonnent la lecture. Notre générateur limite l’export à deux pages.'
  },
  {
    question: 'Puis-je garder une photo sur mon CV ATS ?',
    answer:
      'Non pour la version ATS : la photo bloque l’extraction du texte. Gardez une version avec photo uniquement pour les candidatures directes à un humain (mise en main propre, LinkedIn).'
  },
  {
    question: 'Comment vérifier que mon CV est lisible par un ATS ?',
    answer:
      'Collez le contenu de votre CV dans un éditeur de texte : s’il se lit linéairement, sans caractères manquants, il passera le parsing. Testez aussi vos mots-clés avec notre extracteur d’offre.'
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

    <h1 class="mt-4 text-3xl font-bold">Les 7 erreurs qui font rejeter un CV par les ATS</h1>
    <p class="mt-3 text-gray-700">
      Avant même qu’un recruteur lise votre CV, un logiciel de tri (ATS) l’analyse et attribue un
      score. Voici les seven pièges les plus fréquents — et comment les éviter avec un outil
      gratuit. Pour la structure idéale, consultez d’abord
      <NuxtLink to="/guides/cv-ats" class="text-emerald-700 font-semibold hover:underline">
        le guide « Qu’est-ce qu’un CV ATS ? »
      </NuxtLink>.
    </p>

    <ol class="mt-6 space-y-4">
      <li v-for="(e, i) in erreurs" :key="e.titre" class="rounded-lg border border-gray-200 p-4">
        <h2 class="font-semibold">
          {{ i + 1 }}. {{ e.titre }}
        </h2>
        <p class="mt-1 text-gray-700">{{ e.texte }}</p>
      </li>
    </ol>

    <h2 class="mt-10 text-xl font-bold">Questions fréquentes</h2>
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
        Créer un CV qui passe les ATS
      </NuxtLink>
      <NuxtLink
        to="/modele-cv-ats"
        class="ml-3 inline-block text-sm font-semibold text-emerald-700 hover:underline"
      >
        Voir le modèle de CV ATS →
      </NuxtLink>
    </div>
  </div>
</template>