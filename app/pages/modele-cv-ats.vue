<script setup lang="ts">
import { sampleCv } from '~/data/seed'
import CvPreview from '~/components/CvPreview.vue'
import type { SelectionOffre } from '~/types/cv'

useSeoMeta({
  title: 'Modèle de CV ATS : structure et exemple',
  description:
    "Découvrez la structure d'un CV compatible ATS : sections standards, mise en page une colonne, dates cohérentes, export PDF sélectionnable. Exemple complet à copier.",
  ogTitle: 'Modèle de CV ATS',
  ogDescription: 'Structure et exemple de CV compatible avec les ATS.'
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

const RULES = [
  'Une seule colonne : pas de tableaux, pas de colonnes, pas de zones de texte.',
  'Pas d’images, d’icônes, de graphiques ni de barres de compétences.',
  'Coordonnées dans le corps du CV, jamais en en-tête ou pied de page.',
  'Titres de sections standards : Profil, Expériences professionnelles, Formation, Compétences.',
  'Dates au format MM/AAAA, de manière cohérente.',
  'Puces simples (• ou -), pas de symboles spéciaux.',
  'PDF au texte réel, sélectionnable et copiable — vérifiable par copier-coller.',
  'Une page pour moins de 10 ans d’expérience, deux pages maximum.'
]
</script>

<template>
  <div class="mx-auto max-w-4xl px-4 py-10">
    <h1 class="text-3xl font-bold">Modèle de CV ATS : structure et exemple</h1>
    <p class="mt-3 text-gray-700">
      Les logiciels de recrutement (ATS) comparent des CV à des offres d'emploi en extrayant leur
      texte. Un CV mal structuré — colonnes, images, titres originaux — est lu de travers ou
      rejeté. Voici la structure recommandée, suivie d'un exemple complet.
    </p>

    <h2 class="mt-8 text-xl font-bold">Les 8 règles d'or</h2>
    <ol class="mt-4 list-decimal space-y-2 pl-5 text-gray-700">
      <li v-for="rule in RULES" :key="rule">{{ rule }}</li>
    </ol>

    <AdSlot slot="0000000002" format="horizontal" />

    <h2 class="mt-8 text-xl font-bold">Exemple de CV ATS</h2>
    <p class="mt-2 text-gray-700">
      Exemple de développeur fullstack — la même mise en page que notre
      <NuxtLink to="/editeur" class="text-emerald-700 font-semibold hover:underline">éditeur gratuit</NuxtLink>.
    </p>
    <div class="mt-4">
      <CvPreview :cv="cv" :selection="selection" />
    </div>

    <h2 class="mt-8 text-xl font-bold">Variante par métier</h2>
    <p class="mt-2 text-gray-700">
      Adaptez le contenu à votre métier :
      <NuxtLink to="/cv-ats-developpeur" class="text-emerald-700 font-semibold hover:underline">CV ATS développeur</NuxtLink>,
      <NuxtLink to="/cv-ats-data-analyst" class="text-emerald-700 font-semibold hover:underline">data analyst</NuxtLink>,
      <NuxtLink to="/cv-ats-devops" class="text-emerald-700 font-semibold hover:underline">DevOps</NuxtLink>,
      <NuxtLink to="/cv-ats-chef-projet" class="text-emerald-700 font-semibold hover:underline">chef de projet</NuxtLink>.
    </p>
  </div>
</template>