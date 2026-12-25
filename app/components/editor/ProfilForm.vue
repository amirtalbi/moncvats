<script setup lang="ts">
import { computed } from 'vue'
import { useCvStore } from '~/stores/cv'
import Field from './Field.vue'

const store = useCvStore()
// Référence réactive : store.cv est remplacé au chargement (init/import/exemple).
// Une capture figée pointerait sur un objet détaché → champs profil non sauvés.
const profil = computed(() => store.cv.profil)
</script>

<template>
  <section class="rounded-lg border border-gray-200 bg-white p-4">
    <h2 class="mb-3 font-semibold">1. Informations personnelles</h2>
    <div class="grid gap-3 sm:grid-cols-2">
      <Field v-model="profil.prenom" label="Prénom" placeholder="Amine" />
      <Field v-model="profil.nom" label="Nom" placeholder="Benali" />
      <Field v-model="profil.titre" label="Titre du CV" placeholder="Développeur Fullstack" />
      <Field v-model="profil.email" label="Email" type="email" placeholder="prenom.nom@example.com" />
      <Field v-model="profil.telephone" label="Téléphone" placeholder="06 12 34 56 78" />
      <Field v-model="profil.ville" label="Ville" placeholder="Lyon" />
    </div>

    <label class="mt-3 block">
      <span class="text-xs font-semibold text-gray-600">Profil (2-3 phrases)</span>
      <textarea
        v-model="profil.texte"
        rows="3"
        class="mt-1 w-full rounded border border-gray-300 px-2 py-1.5 text-sm focus:border-emerald-500 focus:outline-none"
        placeholder="Développeur fullstack avec X ans d'expérience sur…"
      />
    </label>

    <div class="mt-3">
      <p class="text-xs font-semibold text-gray-600">Liens (portfolio, GitHub, LinkedIn)</p>
      <div v-for="(lien, index) in profil.liens" :key="index" class="mt-2 flex items-end gap-2">
        <Field v-model="lien.label" label="Libellé" placeholder="GitHub" class="w-32" />
        <Field v-model="lien.url" label="URL" placeholder="https://github.com/moi" />
        <button
          type="button"
          class="rounded border border-red-200 px-2 py-1.5 text-sm text-red-600 hover:bg-red-50"
          @click="store.removeLien(index)"
        >
          Retirer
        </button>
      </div>
      <button
        type="button"
        class="mt-2 rounded border border-gray-300 px-3 py-1.5 text-sm hover:bg-gray-50"
        @click="store.addLien()"
      >
        + Ajouter un lien
      </button>
    </div>
  </section>
</template>