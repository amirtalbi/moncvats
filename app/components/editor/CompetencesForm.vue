<script setup lang="ts">
import { useCvStore } from '~/stores/cv'
import { skillTags } from '~/utils/text'
import Field from './Field.vue'
import TagsInput from './TagsInput.vue'

const store = useCvStore()

const CATEGORIES = ['Langages', 'Frameworks', 'Outils', 'Bases de données', 'Langues', 'Savoir-être']

function applyAutoTags(competenceId: string) {
  const competence = store.cv.competences.find((c) => c.id === competenceId)
  if (!competence || !competence.nom) return
  const tags = new Set([...competence.tags, ...skillTags(competence.nom)])
  competence.tags = [...tags]
}
</script>

<template>
  <section class="rounded-lg border border-gray-200 bg-white p-4">
    <div class="mb-3 flex items-center justify-between">
      <h2 class="font-semibold">4. Compétences</h2>
      <button
        type="button"
        class="rounded bg-emerald-700 px-3 py-1.5 text-sm font-semibold text-white hover:bg-emerald-800"
        @click="store.addCompetence()"
      >
        + Ajouter
      </button>
    </div>

    <p v-if="store.cv.competences.length === 0" class="text-sm text-gray-500">
      Ajoutez vos compétences : elles alimentent la détection de mots-clés des offres.
    </p>

    <div v-for="comp in store.cv.competences" :key="comp.id" class="mt-3 rounded border border-gray-200 p-3">
      <div class="grid gap-3 sm:grid-cols-3">
        <Field v-model="comp.nom" label="Compétence" placeholder="React" @update:model-value="() => applyAutoTags(comp.id)" />
        <label class="block">
          <span class="text-xs font-semibold text-gray-600">Catégorie</span>
          <select
            v-model="comp.categorie"
            class="mt-1 w-full rounded border border-gray-300 px-2 py-1.5 text-sm focus:border-emerald-500 focus:outline-none"
          >
            <option value="">— choisir —</option>
            <option v-for="cat in CATEGORIES" :key="cat" :value="cat">{{ cat }}</option>
          </select>
        </label>
        <div class="flex items-end">
          <button
            type="button"
            class="rounded border border-gray-300 px-3 py-1.5 text-sm hover:bg-gray-50"
            @click="applyAutoTags(comp.id)"
          >
            Générer les tags
          </button>
        </div>
      </div>
      <div class="mt-3">
        <TagsInput :model-value="comp.tags" @update:model-value="comp.tags = $event" />
      </div>
      <button
        type="button"
        class="mt-3 rounded border border-red-200 px-3 py-1.5 text-sm text-red-600 hover:bg-red-50"
        @click="store.removeCompetence(comp.id)"
      >
        Supprimer
      </button>
    </div>
  </section>
</template>