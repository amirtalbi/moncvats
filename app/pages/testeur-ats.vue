<script setup lang="ts">
import { ref } from 'vue'
import { auditCv, type AuditResult } from '~/lib/atsAudit'

useSeoMeta({
  title: 'Testeur de CV ATS — analyse gratuite, sans envoi',
  description:
    "Collez votre CV (et une offre) et découvrez instantanément ce qu'un ATS en lit : sections, dates, coordonnées et mots-clés manquants. Gratuit, sans compte, tout reste dans votre navigateur."
})

const cvText = ref('')
const offerText = ref('')
const result = ref<AuditResult | null>(null)

function analyze() {
  result.value = auditCv(cvText.value, offerText.value)
}

const FAQ = [
  {
    q: 'Mes données sont-elles envoyées ?',
    a: "Vos données ne quittent jamais votre navigateur : l'analyse est entièrement calculée localement, rien n'est transmis ni conservé. Le site affiche des publicités dont le consentement est géré par Cookiebot (voir la politique de confidentialité)."
  },
  {
    q: 'Quel est le score de lisibilité ?',
    a: 'Un indicateur de la cohérence de votre CV avec ce qu\'un ATS attend : coordonnées, sections standards, dates lisibles, longueur et couverture des mots-clés de l\'offre.'
  },
  {
    q: 'Pourquoi coller aussi une offre ?',
    a: 'Avec une offre, le testeur calcule la couverture de ses mots-clés dans votre CV et liste ceux qui manquent — c\'est ce que les filtres comparent.'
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
</script>

<template>
  <div>
    <section class="mx-auto max-w-4xl px-4 pt-12 pb-8">
      <h1 class="text-4xl font-bold leading-tight">Testez votre CV comme un ATS le lit</h1>
      <p class="mt-3 max-w-2xl text-lg text-gray-600">
        Collez votre CV, optionnellement une offre, et obtainez instantanément ce que les logiciels de
        recrutement voient : sections, dates, coordonnées et mots-clés manquants.
      </p>
      <p class="mt-3 text-sm text-gray-600">
        Gratuit · sans compte · rien ne quitte votre navigateur
      </p>
    </section>

    <!-- Formulaire : la feuille -->
    <section class="mx-auto max-w-4xl px-4 pb-10">
      <div class="sheet p-6">
        <label class="block text-sm font-semibold" for="cv">Votre CV (texte)</label>
        <textarea
          id="cv"
          v-model="cvText"
          rows="10"
          class="mt-2 w-full rounded border border-gray-300 bg-white p-3 text-sm"
          placeholder="Collez ici le texte de votre CV (sections, expériences, compétences…)"
        ></textarea>

        <label class="mt-5 block text-sm font-semibold" for="offre">Offre visée (optionnel)</label>
        <textarea
          id="offre"
          v-model="offerText"
          rows="5"
          class="mt-2 w-full rounded border border-gray-300 bg-white p-3 text-sm"
          placeholder="Collez le texte de l'offre pour mesurer la couverture de ses mots-clés"
        ></textarea>

        <div class="mt-5 flex flex-wrap items-center gap-4">
          <button type="button" class="btn btn-ink" :disabled="!cvText.trim()" @click="analyze">
            Analyser mon CV
          </button>
          <span v-if="!cvText.trim()" class="text-sm text-gray-600">Collez d'abord votre CV.</span>
        </div>
      </div>
    </section>

    <!-- Résultat -->
    <section v-if="result" class="rule">
      <div class="mx-auto max-w-4xl px-4 py-10">
        <div class="flex items-baseline gap-3">
          <span class="font-display text-5xl font-bold">{{ result.score }}</span>
          <span class="text-sm text-gray-600">/ 100 — lisibilité ATS</span>
        </div>

        <ul class="mt-6 divide-y divide-gray-200">
          <li v-for="c in result.checks" :key="c.id" class="flex items-start gap-3 py-3">
            <span class="dot mt-1" :class="`dot-${c.level}`"></span>
            <div>
              <p class="font-semibold">{{ c.label }}</p>
              <p class="mt-0.5 text-sm text-gray-600">{{ c.message }}</p>
            </div>
          </li>
        </ul>

        <div v-if="result.keywords.length" class="mt-6">
          <p class="text-sm font-semibold">Mots-clés de l'offre</p>
          <div class="mt-2 flex flex-wrap gap-2">
            <span
              v-for="k in result.keywords"
              :key="k.mot"
              class="rounded px-2 py-1 text-xs"
              :class="k.present ? 'mark-soft' : 'border border-gray-300 text-gray-600'"
            >
              {{ k.mot }}
            </span>
          </div>
          <p class="mt-2 text-sm text-gray-600">
            Surlignés : présents dans votre CV. Au filet : à ajouter quand c'est vrai.
          </p>
        </div>

        <div class="mt-8 flex flex-wrap items-center gap-4">
          <NuxtLink to="/editeur" class="btn btn-mark">Corriger dans l'éditeur</NuxtLink>
          <NuxtLink to="/exemples" class="link">Voir un exemple de CV</NuxtLink>
        </div>
      </div>
    </section>

    <!-- FAQ -->
    <section class="rule">
      <div class="mx-auto max-w-4xl px-4 py-10">
        <h2 class="text-2xl font-bold">Questions fréquentes</h2>
        <div class="mt-6 space-y-3">
          <details v-for="f in FAQ" :key="f.q" class="sheet p-4">
            <summary class="cursor-pointer font-semibold">{{ f.q }}</summary>
            <p class="mt-2 text-sm text-gray-600">{{ f.a }}</p>
          </details>
        </div>
      </div>
    </section>
  </div>
</template>