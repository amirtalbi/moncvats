<script setup lang="ts">
import { onMounted, onUnmounted, watch } from 'vue'
import { useCvStore } from '~/stores/cv'
import ProfilForm from '~/components/editor/ProfilForm.vue'
import ExperiencesForm from '~/components/editor/ExperiencesForm.vue'
import FormationsForm from '~/components/editor/FormationsForm.vue'
import CompetencesForm from '~/components/editor/CompetencesForm.vue'
import OffrePanel from '~/components/editor/OffrePanel.vue'
import ExportPanel from '~/components/editor/ExportPanel.vue'
import CvPreview from '~/components/CvPreview.vue'

/**
 * Page editeur : non indexable (noindex), aucune requete serveur (CA7).
 * Sauvegarde automatique debouncee dans le localStorage (F5 / CA4).
 */
const store = useCvStore()

useSeoMeta({
  title: 'Éditeur — Créer mon CV ATS',
  description:
    "Éditeur gratuit de CV compatible ATS : saisie de la base, adaptation par offre, aperçu temps réel et export PDF.",
  robots: 'noindex, nofollow'
})

let saveTimer: ReturnType<typeof setTimeout> | null = null

function scheduleSave() {
  if (saveTimer) clearTimeout(saveTimer)
  saveTimer = setTimeout(() => store.persist(), 400)
}

onMounted(() => {
  store.init()
  watch(() => store.cv, scheduleSave, { deep: true })
  watch(() => store.selection, scheduleSave, { deep: true })
})

onUnmounted(() => {
  if (saveTimer) clearTimeout(saveTimer)
  store.persist()
})
</script>

<template>
  <div class="mx-auto max-w-6xl px-4 py-6">
    <h1 class="text-2xl font-bold">Éditeur de CV ATS</h1>
    <p class="mt-1 text-sm text-gray-600">
      Saisissez votre base une fois, adaptez-la à chaque offre, exportez un PDF compatible ATS.
      Tout reste dans votre navigateur — aucun compte, aucune donnée serveur.
    </p>

    <div class="mt-6 grid gap-6 lg:grid-cols-2">
      <!-- Colonne gauche : formulaires + offre -->
      <div class="space-y-4">
        <ProfilForm />
        <ExperiencesForm />
        <FormationsForm />
        <CompetencesForm />
        <OffrePanel />
        <ExportPanel />
      </div>

      <!-- Colonne droite : apercu temps reel (F3) -->
      <div class="lg:sticky lg:top-4 lg:self-start">
        <h2 class="mb-2 font-semibold">Aperçu du CV (mise en page ATS)</h2>
        <CvPreview :cv="store.cv" :selection="store.selection" />
        <p class="mt-2 text-xs text-gray-500">
          Une seule colonne, sections standards, puces simples, dates MM/AAAA — conforme aux
          parseurs ATS. Le PDF exporté contient du texte réel, sélectionnable et copiable.
        </p>
      </div>
    </div>
  </div>
</template>