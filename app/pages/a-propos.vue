<script lang="ts">
export default { name: 'APropos' }
</script>

<script setup lang="ts">
useSeoMeta({
  title: 'À propos — mon-cv-ats.fr',
  description:
    'mon-cv-ats.fr est un générateur de CV gratuit, compatible ATS, sans compte ni collecte de données. Découvrez la démarche, les principes et le contact.'
})

const jsonLd = JSON.stringify({
  '@context': 'https://schema.org',
  '@type': 'AboutPage',
  name: 'À propos de mon-cv-ats.fr',
  url: 'https://mon-cv-ats.fr/a-propos',
  mainEntityOfPage: {
    '@type': 'WebSite',
    '@id': 'https://mon-cv-ats.fr/',
    name: 'mon-cv-ats.fr'
  },
  about: {
    '@type': 'SoftwareApplication',
    name: 'Générateur de CV ATS',
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Web',
    description:
      'Générateur de CV compatible ATS (Applicant Tracking System) : base réutilisable, adaptation par offre, export PDF au texte sélectionnable.',
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'EUR' }
  }
})

useHead({
  script: [{ type: 'application/ld+json', innerHTML: jsonLd }]
})
</script>

<template>
  <div class="mx-auto max-w-3xl px-4 py-10">
    <h1 class="text-3xl font-bold">À propos de mon-cv-ats.fr</h1>
    <p class="mt-3 text-gray-700">
      <strong>mon-cv-ats.fr</strong> est un générateur de CV <strong>gratuit</strong>, compatible avec
      les logiciels de recrutement (ATS), qui fonctionne entièrement dans votre navigateur. Vous
      saisissez votre base une seule fois, vous l'adaptez au texte de chaque offre, puis vous
      exportez un PDF au texte sélectionnable prêt pour les parseurs.
    </p>

    <h2 class="mt-8 text-xl font-bold">Nos principes</h2>
    <ul class="mt-3 list-disc space-y-2 pl-5 text-gray-700">
      <li><strong>Gratuit et sans compte</strong> : aucune inscription, aucun email requis.</li>
      <li><strong>Privé par défaut</strong> : vos données restent dans votre navigateur (localStorage) ; rien n'est envoyé à un serveur. Export/import JSON possible.</li>
      <li><strong>Compatible ATS</strong> : une colonne, des titres standards, des dates MM/AAAA, des puces simples, un PDF au texte réel.</li>
      <li><strong>Sans IA</strong> : l'extraction de mots-clés d'une offre repose sur un vocabulaire et des synonymes, pas sur un modèle génératif — résultat reproductible et transparent.</li>
    </ul>

    <h2 class="mt-8 text-xl font-bold">Comment ça marche ?</h2>
    <p class="mt-2 text-gray-700">
      Renseignez votre base, collez une offre pour voir les mots-clés trouvés et manquants,
      sélectionnez ce qui doit apparaître, puis exportez. Tout est détaillé dans
      <NuxtLink to="/guides/cv-ats" class="text-emerald-700 font-semibold hover:underline">le guide « Qu'est-ce qu'un CV ATS ? »</NuxtLink>.
    </p>

    <h2 class="mt-8 text-xl font-bold">Contact et transparence</h2>
    <p class="mt-2 text-gray-700">
      Une question, un bug, une suggestion ? Écrivez-nous à
      <a href="mailto:contact@mon-cv-ats.fr" class="text-emerald-700 font-semibold hover:underline">contact@mon-cv-ats.fr</a>.
      Le code du projet est public :
      <a
        href="https://github.com/amirtalbi/moncvats"
        class="text-emerald-700 font-semibold hover:underline"
        rel="noopener"
        >github.com/amirtalbi/moncvats</a
      >. Les règles de données sont dans la
      <NuxtLink to="/confidentialite" class="text-emerald-700 font-semibold hover:underline">politique de confidentialité</NuxtLink>.
    </p>

    <div class="mt-8 rounded-lg border border-emerald-200 bg-emerald-50 p-4">
      <NuxtLink
        to="/editeur"
        class="inline-block rounded-md bg-emerald-700 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-800"
      >
        Créer mon CV ATS gratuit
      </NuxtLink>
    </div>
  </div>
</template>