<script lang="ts">
import { METIERS } from '~/data/metiers'

/** Pages de longue traine prerendees (CdC §3.2). */
export function generateRoutes() {
  return METIERS.map((m) => `/cv-ats-${m.slug}`)
}
</script>

<script setup lang="ts">
import { METIERS } from '~/data/metiers'
import { sampleCv } from '~/data/seed'
import { exempleCvPour } from '~/data/exempleCv'
import CvPreview from '~/components/CvPreview.vue'
import type { CvData, SelectionOffre } from '~/types/cv'

const route = useRoute()
const slug = computed(() =>
  Array.isArray(route.params.metier) ? route.params.metier[0] : route.params.metier
)
const metier = computed(() => METIERS.find((m) => m.slug === slug.value))

useSeoMeta({
  title: () => `CV ATS ${metier.value?.nom ?? 'métier'} : modèle et conseils`,
  description: () =>
    `Modèle de CV ATS pour ${metier.value?.nom ?? 'un métier'} : structure, mots-clés importants et exemple à adapter gratuitement.`
})

// Exemple de CV spécifique au métier (mots-clés du métier), pas un CV générique.
const cv = computed<CvData>(() => (metier.value ? exempleCvPour(metier.value) : sampleCv()))
const selection = computed<SelectionOffre>(() => ({
  offreTexte: '',
  inclus: {
    experiences: cv.value.experiences.map((e) => e.id),
    missions: cv.value.experiences.flatMap((e) => e.missions.map((m) => m.id)),
    competences: cv.value.competences.map((c) => c.id)
  }
}))
</script>

<template>
  <div>
    <div v-if="metier" class="mx-auto max-w-4xl px-4 py-10">
      <h1 class="text-3xl font-bold">CV ATS {{ metier.nom }} : modèle et conseils</h1>
      <p class="mt-3 text-gray-700">{{ metier.conseil }}</p>

      <h2 class="mt-8 text-xl font-bold">Mots-clés souvent cités dans les offres</h2>
      <ul class="mt-3 flex flex-wrap gap-2">
        <li
          v-for="mot in metier.motsCles"
          :key="mot"
          class="rounded-full bg-emerald-100 px-3 py-1 text-sm text-emerald-800"
        >
          {{ mot }}
        </li>
      </ul>

      <AdSlot slot="0000000004" format="horizontal" />

      <h2 class="mt-8 text-xl font-bold">Exemple de structure ATS</h2>
      <p class="mt-2 text-gray-700">
        Exemple de structure pour ce métier : reprenez-le dans l'éditeur, saisissez votre base une
        fois, puis adaptez-la au texte de chaque offre.
      </p>
      <div class="mt-4">
        <CvPreview :cv="cv" :selection="selection" />
      </div>

      <div class="mt-8 rounded-lg border border-emerald-200 bg-emerald-50 p-4">
        <NuxtLink
          to="/editeur"
          class="inline-block rounded-md bg-emerald-700 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-800"
        >
          Créer mon CV ATS gratuit
        </NuxtLink>
      </div>
    </div>

    <div v-else class="mx-auto max-w-4xl px-4 py-10">
      <h1 class="text-2xl font-bold">Métier introuvable</h1>
      <p class="mt-2 text-gray-600">
        Cette page métier n'existe pas encore.
        <NuxtLink to="/" class="text-emerald-700 font-semibold hover:underline">
          Retour à l'accueil
        </NuxtLink>.
      </p>
    </div>
  </div>
</template>