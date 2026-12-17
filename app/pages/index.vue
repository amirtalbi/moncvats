<script setup lang="ts">
useSeoMeta({
  title: 'Générateur de CV ATS gratuit — sans compte',
  description:
    "Créez gratuitement un CV compatible avec les logiciels de recrutement (ATS) : base réutilisable, adaptation par offre, export PDF au texte sélectionnable. Sans inscription, données conservées dans votre navigateur.",
  ogTitle: 'Générateur de CV ATS gratuit',
  ogDescription:
    'Adaptez votre CV à chaque offre et exportez un PDF au texte sélectionnable, conçu pour les logiciels de recrutement (ATS). Gratuit, sans compte.'
})

const FAQ = [
  {
    q: "Qu'est-ce qu'un CV ATS ?",
    a: "Un CV compatible avec les Applicant Tracking Systems : mise en page une colonne, sections aux titres standards, pas de tableaux ni d'images, dates cohérentes, et PDF au texte sélectionnable pour que les parseurs extraient vos informations sans erreur."
  },
  {
    q: 'Faut-il créer un compte ?',
    a: 'Non. La version gratuite fonctionne entièrement dans votre navigateur : votre base CV est stockée localement (localStorage) et peut être exportée/importée en JSON.'
  },
  {
    q: 'Comment adapter mon CV à une offre ?',
    a: "Collez le texte de l'offre dans l'éditeur. L'outil détecte les mots-clés présents dans l'offre et indique ceux manquants dans votre base. Cochez ensuite les expériences, missions et compétences à inclure, puis exportez le PDF."
  },
  {
    q: 'Le PDF est-il vraiment lisible par les ATS ?',
    a: "La mise en page est conçue pour les ATS : une seule colonne, des titres de sections standards, du texte réel sélectionnable (pas d'image). Les ATS varient selon les éditeurs — testez le rendu en copiant-collant le PDF dans un éditeur de texte."
  },
  {
    q: 'Mes données sont-elles collectées ?',
    a: "Vos données de CV ne quittent jamais votre navigateur : elles sont stockées localement (export JSON possible pour les transférer). Le site affiche en revanche des publicités (Google AdSense) dont le consentement est géré par Cookiebot — voir la politique de confidentialité pour le détail des cookies."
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

useHead({
  script: [{ type: 'application/ld+json', innerHTML: faqJsonLd }]
})

const STEPS = [
  { n: '1', t: 'Renseignez votre base', d: 'Profil, expériences, formations, compétences. Une seule saisie, réutilisable.' },
  { n: '2', t: 'Collez une offre', d: "Les mots-clés trouvés et manquants s'affichent instantanément." },
  { n: '3', t: 'Sélectionnez', d: 'Cochez les expériences, missions et compétences à faire apparaître.' },
  { n: '4', t: 'Exportez', d: 'Un PDF A4 au texte sélectionnable, nommé automatiquement.' }
]
</script>

<template>
  <div>
    <!-- Hero : la feuille CV surlignée = le moment le plus caractéristique du sujet -->
    <section class="mx-auto max-w-6xl px-4 pt-14 pb-12">
      <div class="grid items-center gap-10 md:grid-cols-2">
        <div>
          <h1 class="text-4xl font-bold leading-tight sm:text-5xl">
            Votre CV, lu par les machines. <br />
            Et par les humains.
          </h1>
          <p class="mt-4 max-w-md text-lg text-gray-600">
            La plupart des candidatures sont triées par un logiciel avant d'être lues. Créez un CV
            qui passe ce filtrage, adaptez-le à chaque offre, exportez-le en PDF propre.
          </p>
          <div class="mt-7 flex flex-wrap items-center gap-4">
            <NuxtLink to="/editeur" class="btn btn-mark">Créer mon CV</NuxtLink>
            <NuxtLink to="/testeur-ats" class="link">Tester mon CV d'abord</NuxtLink>
          </div>
          <p class="mt-4 text-sm text-gray-600">Gratuit · sans compte · votre CV reste dans votre navigateur</p>
        </div>

        <!-- La feuille : mots-clés surlignés au feutre -->
        <div class="sheet rotate-[-0.6deg] p-6">
          <p class="font-display text-xl font-bold">Amine Benali</p>
          <p class="text-sm text-gray-600">Développeur fullstack</p>
          <p class="mt-4 border-b border-gray-900 pb-1 text-xs font-bold uppercase tracking-wider">
            Expérience
          </p>
          <p class="mt-2 text-sm font-bold">Développeur fullstack senior — Scale-up SaaS</p>
          <p class="text-xs text-gray-600">06/2021 – aujourd'hui</p>
          <ul class="mt-1 space-y-1 text-sm">
            <li>• Fonctionnalités <span class="mark">React</span> et <span class="mark">Node.js</span> livrées en continu.</li>
            <li>• <span class="mark">CI/CD</span> Docker : déploiements quotidiens sans interruption.</li>
          </ul>
          <p class="mt-4 border-b border-gray-900 pb-1 text-xs font-bold uppercase tracking-wider">
            Compétences
          </p>
          <p class="mt-1 text-sm">TypeScript, React, Node.js, <span class="mark-soft">SQL</span>, Docker</p>
        </div>
      </div>
    </section>

    <AdSlot slot="0000000001" format="horizontal" />

    <!-- Comment ça marche : vraie séquence -> numéros de marge -->
    <section class="rule">
      <div class="mx-auto max-w-4xl px-4 py-12">
        <h2 class="text-2xl font-bold">Comment ça marche</h2>
        <ol class="mt-6 divide-y divide-gray-200">
          <li v-for="s in STEPS" :key="s.n" class="grid grid-cols-[3rem_1fr] gap-4 py-4">
            <span class="num">{{ s.n }}</span>
            <div>
              <p class="font-semibold">{{ s.t }}</p>
              <p class="mt-1 text-sm text-gray-600">{{ s.d }}</p>
            </div>
          </li>
        </ol>
      </div>
    </section>

    <!-- Guides + maillage : listes à filets, pas de cartes -->
    <section class="rule">
      <div class="mx-auto max-w-4xl px-4 py-12">
        <h2 class="text-2xl font-bold">Guides et exemples</h2>
        <div class="mt-6 divide-y divide-gray-200">
          <NuxtLink to="/guides/cv-ats" class="group flex items-baseline justify-between gap-4 py-4">
            <span class="font-semibold group-hover:underline">Qu'est-ce qu'un CV ATS ?</span>
            <span class="text-sm text-gray-600">Le guide complet</span>
          </NuxtLink>
          <NuxtLink to="/guides/erreurs-cv-ats" class="group flex items-baseline justify-between gap-4 py-4">
            <span class="font-semibold group-hover:underline">Les 7 erreurs qui rejettent un CV</span>
            <span class="text-sm text-gray-600">Et comment les corriger</span>
          </NuxtLink>
          <NuxtLink to="/exemples" class="group flex items-baseline justify-between gap-4 py-4">
            <span class="font-semibold group-hover:underline">Exemples de CV par métier</span>
            <span class="text-sm text-gray-600">À adapter gratuitement</span>
          </NuxtLink>
        </div>
        <p class="mt-4 text-sm text-gray-600">
          Modèles par métier :
          <NuxtLink to="/cv-ats-developpeur" class="link">développeur</NuxtLink>,
          <NuxtLink to="/cv-ats-comptable" class="link">comptable</NuxtLink>,
          <NuxtLink to="/cv-ats-aide-soignant" class="link">aide-soignant</NuxtLink>,
          <NuxtLink to="/cv-ats-chauffeur-livreur" class="link">chauffeur-livreur</NuxtLink>,
          <NuxtLink to="/cv-ats-infirmier" class="link">infirmier</NuxtLink>…
        </p>
      </div>
    </section>

    <!-- FAQ -->
    <section class="rule">
      <div class="mx-auto max-w-4xl px-4 py-12">
        <h2 class="text-2xl font-bold">Questions fréquentes</h2>
        <div class="mt-6 space-y-3">
          <details
            v-for="item in FAQ"
            :key="item.q"
            class="sheet p-4"
          >
            <summary class="cursor-pointer font-semibold">{{ item.q }}</summary>
            <p class="mt-2 text-sm text-gray-600">{{ item.a }}</p>
          </details>
        </div>
      </div>
    </section>

    <!-- Bandeau final -->
    <section class="rule">
      <div class="mx-auto max-w-4xl px-4 py-12">
        <div class="mark-soft sheet p-6">
          <p class="font-display text-xl font-bold">Un CV qui passe le tri, en moins de 5 minutes.</p>
          <div class="mt-4">
            <NuxtLink to="/editeur" class="btn btn-ink">Créer mon CV</NuxtLink>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>