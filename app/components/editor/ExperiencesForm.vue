<script setup lang="ts">
import { useCvStore } from '~/stores/cv'
import Field from './Field.vue'
import TagsInput from './TagsInput.vue'

const store = useCvStore()
</script>

<template>
  <section class="rounded-lg border border-gray-200 bg-white p-4">
    <div class="mb-3 flex items-center justify-between">
      <h2 class="font-semibold">2. Expériences professionnelles</h2>
      <button
        type="button"
        class="rounded bg-emerald-700 px-3 py-1.5 text-sm font-semibold text-white hover:bg-emerald-800"
        @click="store.addExperience()"
      >
        + Ajouter
      </button>
    </div>

    <p v-if="store.cv.experiences.length === 0" class="text-sm text-gray-500">
      Aucune expérience. Ajoutez vos postes, du plus récent au plus ancien.
    </p>

    <div
      v-for="exp in store.cv.experiences"
      :key="exp.id"
      class="mt-3 rounded border border-gray-200 p-3"
    >
      <div class="grid gap-3 sm:grid-cols-2">
        <Field v-model="exp.poste" label="Poste" placeholder="Développeur Fullstack" />
        <Field v-model="exp.entreprise" label="Entreprise" placeholder="SaaSflow" />
        <Field v-model="exp.debut" label="Début (AAAA-MM)" type="month" />
        <Field v-model="exp.fin" label="Fin (AAAA-MM, vide = aujourd'hui)" type="month" />
      </div>

      <div class="mt-3">
        <TagsInput :model-value="exp.tags" @update:model-value="exp.tags = $event" />
      </div>

      <div class="mt-3">
        <p class="text-xs font-semibold text-gray-600">Missions (une puce par mission)</p>
        <div v-for="mission in exp.missions" :key="mission.id" class="mt-2 rounded bg-gray-50 p-2">
          <textarea
            v-model="mission.texte"
            rows="2"
            class="w-full rounded border border-gray-300 px-2 py-1.5 text-sm focus:border-emerald-500 focus:outline-none"
            placeholder="Développement d'un portail React utilisé par 40 000 utilisateurs…"
          />
          <div class="mt-2 flex items-end gap-2">
            <div class="flex-1">
              <TagsInput :model-value="mission.tags" @update:model-value="mission.tags = $event" />
            </div>
            <button
              type="button"
              class="rounded border border-red-200 px-2 py-1.5 text-sm text-red-600 hover:bg-red-50"
              @click="store.removeMission(exp.id, mission.id)"
            >
              Retirer
            </button>
          </div>
        </div>
        <button
          type="button"
          class="mt-2 rounded border border-gray-300 px-3 py-1 text-sm hover:bg-gray-50"
          @click="store.addMission(exp.id)"
        >
          + Ajouter une mission
        </button>
      </div>

      <button
        type="button"
        class="mt-3 rounded border border-red-200 px-3 py-1.5 text-sm text-red-600 hover:bg-red-50"
        @click="store.removeExperience(exp.id)"
      >
        Supprimer cette expérience
      </button>
    </div>
  </section>
</template>