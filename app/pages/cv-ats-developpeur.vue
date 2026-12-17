<script setup lang="ts">
import { sampleCv } from '~/data/seed'
import CvPreview from '~/components/CvPreview.vue'
import type { SelectionOffre } from '~/types/cv'

useSeoMeta({
  title: 'CV ATS développeur : modèle et conseils',
  description:
    "CV développeur compatible ATS : mots-clés techniques, structure des expériences, exemple complet et générateur gratuit.",
  ogTitle: 'CV ATS développeur',
  ogDescription: 'Modèle et conseils de CV ATS pour développeurs web.'
})

const cv = sampleCv()
const selection: SelectionOffre = {
  offreTexte: '',
  inclus: {
    experiences: cv.experiences.map((e) => e.id),
    missions: cv.experiences.flatMap((e) => e.missions.map((m) => m.id)),
    competences: cv.competences.map((c) => c.id)
  }
}

const TIPS = [
  'Listez les technologies exactement comme dans les offres : React, Node.js, TypeScript, Docker. Les ATS comparent des chaînes, pas des synonymes.',
  "Chaque puce de mission suit le format « verbe d'action + contexte + résultat chiffré » : « Développé un portail React utilisé par 40 000 utilisateurs/mois ».",
  "Regroupez les compétences par catégorie (langages, frameworks, outils) : les parseurs associent chaque catégorie aux mots-clés de l'offre.",
  'Indiquez les versions seulement si utiles (PostgreSQL 14) ; sinon le nom simple suffit et reste lisible.',
  'Une page suffit avant 10 ans d expérience ; au-delà, deux pages maximum, du plus récent au plus ancien.'
]
</script>

<template>
  <div class="mx-auto max-w-4xl px-4 py-10">
    <h1 class="text-3xl font-bold">CV ATS développeur : modèle et conseils</h1>
    <p class="mt-3 text-gray-700">
      Les ATS des recruteurs tech extraient le texte de votre CV et le comparent aux mots-clés de
      l'offre. Un CV développeur doit donc être sobre : une colonne, des titres standards, des
      technologies écrites littéralement.
    </p>

    <h2 class="mt-8 text-xl font-bold">Conseils pour un CV développeur ATS</h2>
    <ul class="mt-4 list-disc space-y-2 pl-5 text-gray-700">
      <li v-for="tip in TIPS" :key="tip">{{ tip }}</li>
    </ul>

    <AdSlot slot="0000000003" format="horizontal" />

    <h2 class="mt-8 text-xl font-bold">Exemple de CV développeur</h2>
    <div class="mt-4">
      <CvPreview :cv="cv" :selection="selection" />
    </div>

    <div class="mt-8 rounded-lg border border-emerald-200 bg-emerald-50 p-4">
      <p class="font-semibold text-emerald-800">
        Adaptez ce modèle à votre offre en quelques minutes.
      </p>
      <NuxtLink
        to="/editeur"
        class="mt-2 inline-block rounded-md bg-emerald-700 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-800"
      >
        Ouvrir l'éditeur gratuit
      </NuxtLink>
    </div>
  </div>
</template>