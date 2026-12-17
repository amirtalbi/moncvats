<script setup lang="ts">
import { useCvStore } from '~/stores/cv'
import Field from './Field.vue'

const store = useCvStore()
</script>

<template>
  <section class="rounded-lg border border-gray-200 bg-white p-4">
    <div class="mb-3 flex items-center justify-between">
      <h2 class="font-semibold">3. Formations</h2>
      <button
        type="button"
        class="rounded bg-emerald-700 px-3 py-1.5 text-sm font-semibold text-white hover:bg-emerald-800"
        @click="store.addFormation()"
      >
        + Ajouter
      </button>
    </div>

    <p v-if="store.cv.formations.length === 0" class="text-sm text-gray-500">
      Aucune formation. Ajoutez au moins votre diplôme le plus récent.
    </p>

    <div v-for="form in store.cv.formations" :key="form.id" class="mt-3 rounded border border-gray-200 p-3">
      <div class="grid gap-3 sm:grid-cols-2">
        <Field v-model="form.etablissement" label="Établissement" placeholder="Université Lyon 1" />
        <Field v-model="form.diplome" label="Diplôme" placeholder="Master Informatique" />
        <Field v-model="form.debut" label="Début (AAAA-MM)" type="month" />
        <Field v-model="form.fin" label="Fin (AAAA-MM)" type="month" />
      </div>
      <button
        type="button"
        class="mt-3 rounded border border-red-200 px-3 py-1.5 text-sm text-red-600 hover:bg-red-50"
        @click="store.removeFormation(form.id)"
      >
        Supprimer cette formation
      </button>
    </div>
  </section>
</template>