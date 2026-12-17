<script setup lang="ts">
useSeoMeta({
  title: 'Générateur de CV ATS gratuit — sans compte',
  description:
    "Créez gratuitement un CV compatible ATS : base réutilisable, adaptation par offre, export PDF au texte sélectionnable. Sans inscription, données conservées dans votre navigateur.",
  ogTitle: 'Générateur de CV ATS gratuit',
  ogDescription:
    "Adaptez votre CV à chaque offre et exportez un PDF lisible par les logiciels de recrutement (ATS). Gratuit, sans compte."
})

const FAQ = [
  {
    q: "Qu'est-ce qu'un CV ATS ?",
    a: "Un CV compatible avec les Applicant Tracking Systems : mise en page une colonne, sections aux titres standards, pas de tableaux ni d'images, dates cohérentes, et PDF au texte sélectionnable pour que les parseurs extraient vos informations sans erreur."
  },
  {
    q: "Faut-il créer un compte ?",
    a: "Non. La version gratuite fonctionne entièrement dans votre navigateur : votre base CV est stockée localement (localStorage) et peut être exportée/importée en JSON."
  },
  {
    q: "Comment adapter mon CV à une offre ?",
    a: "Collez le texte de l'offre dans l'éditeur. L'outil détecte les mots-clés présents dans l'offre et indique ceux manquants dans votre base. Cochez ensuite les expériences, missions et compétences à inclure, puis exportez le PDF."
  },
  {
    q: "Le PDF est-il vraiment lisible par les ATS ?",
    a: "Oui : le PDF est généré côté client avec du texte réel (pas d'image), une seule colonne, des puces simples et des titres de sections standards. Vous pouvez le tester par copier-coller dans un éditeur de texte."
  },
  {
    q: "Mes données sont-elles collectées ?",
    a: "Non. Aucune donnée n'est envoyée à un serveur : tout est stocké dans votre navigateur. Utilisez l'export JSON pour transférer votre base d'un appareil à l'autre."
  }
]

const faqJsonLd = JSON.stringify({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQ.map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a }
  }))
})

// JSON-LD FAQ via l'API head de Nuxt : une balise <script> dans un template
// Vue est refusee par le compilateur ("tags with side effect ignored").
useHead({
  script: [{ type: 'application/ld+json', innerHTML: faqJsonLd }]
})
</script>

<template>
  <div>
    <!-- Hero -->
    <section class="bg-white">
      <div class="mx-auto max-w-4xl px-4 py-16 text-center">
        <h1 class="text-3xl font-bold leading-tight sm:text-4xl">
          Générateur de CV <span class="text-emerald-700">ATS</span> gratuit
        </h1>
        <p class="mx-auto mt-4 max-w-2xl text-lg text-gray-600">
          Saisissez votre base une seule fois, adaptez-la à chaque offre d'emploi,
          exportez un PDF compatible avec les logiciels de recrutement (ATS).
          Sans compte, sans collecte de données.
        </p>
        <div class="mt-8 flex justify-center gap-3">
          <NuxtLink
            to="/editeur"
            class="rounded-md bg-emerald-700 px-6 py-3 font-semibold text-white hover:bg-emerald-800"
          >
            Créer mon CV
          </NuxtLink>
          <NuxtLink
            to="/modele-cv-ats"
            class="rounded-md border border-gray-300 px-6 py-3 font-semibold hover:bg-gray-50"
          >
            Voir un modèle
          </NuxtLink>
        </div>
      </div>
    </section>

    <!-- Atouts -->
    <section class="mx-auto max-w-4xl px-4 py-12">
      <h2 class="text-2xl font-bold">Pourquoi un CV ATS ?</h2>
      <div class="mt-6 grid gap-4 sm:grid-cols-3">
        <div class="rounded-lg border border-gray-200 bg-white p-4">
          <h3 class="font-semibold">Lisible par les parseurs</h3>
          <p class="mt-1 text-sm text-gray-600">
            Une colonne, des sections standards, du texte réel dans le PDF : les ATS extraient
            vos informations sans erreur.
          </p>
        </div>
        <div class="rounded-lg border border-gray-200 bg-white p-4">
          <h3 class="font-semibold">Adapté à chaque offre</h3>
          <p class="mt-1 text-sm text-gray-600">
            Collez l'offre, visualisez les mots-clés trouvés et manquants, sélectionnez ce qui
            doit apparaître. Moins de 5 minutes pour la deuxième candidature.
          </p>
        </div>
        <div class="rounded-lg border border-gray-200 bg-white p-4">
          <h3 class="font-semibold">100% privé</h3>
          <p class="mt-1 text-sm text-gray-600">
            Aucune donnée serveur : tout est stocké dans votre navigateur, exportable en JSON.
          </p>
        </div>
      </div>
    </section>

    <!-- Publicite : pages SEO uniquement (CdC §10), jamais dans l'editeur -->
    <AdSlot slot="0000000001" format="horizontal" />

    <!-- Fonctionnement -->
    <section class="bg-white">
      <div class="mx-auto max-w-4xl px-4 py-12">
        <h2 class="text-2xl font-bold">Comment ça marche ?</h2>
        <ol class="mt-6 space-y-3 text-gray-700">
          <li><strong>1.</strong> Renseignez votre base CV : profil, expériences, formations, compétences.</li>
          <li><strong>2.</strong> Collez le texte d'une offre : les mots-clés trouvés/manquants s'affichent.</li>
          <li><strong>3.</strong> Cochez les expériences, missions et compétences à inclure.</li>
          <li><strong>4.</strong> Vérifiez l'aperçu, exportez le PDF nommé automatiquement.</li>
        </ol>
      </div>
    </section>

    <!-- Guides + maillage metier (SEO interne) -->
    <section class="bg-white">
      <div class="mx-auto max-w-4xl px-4 py-12">
        <h2 class="text-2xl font-bold">Guides et modèles par métier</h2>
        <div class="mt-6 grid gap-4 sm:grid-cols-2">
          <NuxtLink
            to="/guides/cv-ats"
            class="rounded-lg border border-gray-200 bg-white p-4 hover:border-emerald-300"
          >
            <h3 class="font-semibold">Qu'est-ce qu'un CV ATS ?</h3>
            <p class="mt-1 text-sm text-gray-600">
              Comment les ATS lisent un CV et la structure qui passe le filtrage automatique.
            </p>
          </NuxtLink>
          <NuxtLink
            to="/guides/erreurs-cv-ats"
            class="rounded-lg border border-gray-200 bg-white p-4 hover:border-emerald-300"
          >
            <h3 class="font-semibold">Les 7 erreurs qui rejettent un CV</h3>
            <p class="mt-1 text-sm text-gray-600">
              Les pièges qui bloquent le tri automatique, et comment les corriger gratuitement.
            </p>
          </NuxtLink>
        </div>
        <p class="mt-4 text-sm text-gray-600">
          Modèles par métier :
          <NuxtLink to="/cv-ats-developpeur" class="text-emerald-700 font-semibold hover:underline">développeur</NuxtLink>,
          <NuxtLink to="/cv-ats-comptable" class="text-emerald-700 font-semibold hover:underline">comptable</NuxtLink>,
          <NuxtLink to="/cv-ats-aide-soignant" class="text-emerald-700 font-semibold hover:underline">aide-soignant</NuxtLink>,
          <NuxtLink to="/cv-ats-chauffeur-livreur" class="text-emerald-700 font-semibold hover:underline">chauffeur-livreur</NuxtLink>,
          <NuxtLink to="/cv-ats-vendeur" class="text-emerald-700 font-semibold hover:underline">vendeur</NuxtLink>,
          <NuxtLink to="/cv-ats-infirmier" class="text-emerald-700 font-semibold hover:underline">infirmier</NuxtLink>…
          Ou parcourez la <NuxtLink to="/exemples" class="text-emerald-700 font-semibold hover:underline">galerie d'exemples de CV</NuxtLink>.
        </p>
      </div>
    </section>

    <!-- FAQ -->
    <section class="mx-auto max-w-4xl px-4 py-12">
      <h2 class="text-2xl font-bold">Questions fréquentes</h2>
      <div class="mt-6 space-y-3">
        <details
          v-for="item in FAQ"
          :key="item.q"
          class="rounded-lg border border-gray-200 bg-white p-4"
        >
          <summary class="cursor-pointer font-semibold">{{ item.q }}</summary>
          <p class="mt-2 text-sm text-gray-600">{{ item.a }}</p>
        </details>
      </div>

    </section>
  </div>
</template>