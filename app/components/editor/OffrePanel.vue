<script setup lang="ts">
import { useCvStore } from '~/stores/cv'
import { useKeywordAnalysis } from '~/composables/useKeywordAnalysis'

/**
 * F2 — sélection par offre : collage du texte, extraction des mots-clés
 * (liste statique, sans IA), cases à cocher pour inclure/exclure.
 */
const store = useCvStore()
const analysis = useKeywordAnalysis(
  () => store.selection.offreTexte,
  () => store.cv
)

const coveredKeywords = computed(() => analysis.value.offerKeywords.filter((k) => k.couvert))
const missingKeywords = computed(() => analysis.value.offerKeywords.filter((k) => !k.couvert))

const competencesParCategorie = computed(() => {
  const map = new Map<string, typeof store.cv.competences>()
  for (const c of store.cv.competences) {
    const key = c.categorie || 'Autres'
    const bucket = map.get(key) ?? []
    bucket.push(c)
    map.set(key, bucket)
  }
  return [...map.entries()]
})
</script>

<template>
  <section class="rounded-lg border border-gray-200 bg-white p-4">
    <h2 class="font-semibold">5. Adapter à l'offre</h2>

    <label class="mt-3 block">
      <span class="text-xs font-semibold text-gray-600">
        Collez le texte de l'offre d'emploi
      </span>
      <textarea
        :value="store.selection.offreTexte"
        rows="6"
        class="mt-1 w-full rounded border border-gray-300 px-2 py-1.5 text-sm focus:border-emerald-500 focus:outline-none"
        placeholder="Recrutons un développeur fullstack… (React, TypeScript, Node.js…)"
        @input="store.setOffreTexte(($event.target as HTMLTextAreaElement).value)"
      />
    </label>

    <template v-if="store.selection.offreTexte.trim().length > 0">
      <div class="mt-4 rounded bg-emerald-50 p-3 text-sm">
        <p class="font-semibold">
          Couverture de la base : {{ analysis.coverage }}%
          ({{ coveredKeywords.length }}/{{ analysis.offerKeywords.length }} mots-clés de l'offre)
        </p>

        <div v-if="missingKeywords.length > 0" class="mt-2">
          <p class="font-semibold text-amber-700">Mots-clés manquants dans votre CV :</p>
          <ul class="mt-1 flex flex-wrap gap-1">
            <li
              v-for="k in missingKeywords"
              :key="k.mot"
              class="rounded bg-amber-100 px-2 py-0.5 text-amber-800"
            >
              {{ k.mot }}
            </li>
          </ul>
          <p class="mt-1 text-xs text-amber-700">
            Ajoutez-les en tags de vos compétences ou missions pour améliorer la correspondance.
          </p>
        </div>

        <div v-if="coveredKeywords.length > 0" class="mt-2">
          <p class="font-semibold text-emerald-700">Mots-clés déjà couverts :</p>
          <ul class="mt-1 flex flex-wrap gap-1">
            <li
              v-for="k in coveredKeywords"
              :key="k.mot"
              class="rounded bg-emerald-100 px-2 py-0.5 text-emerald-800"
            >
              {{ k.mot }}
            </li>
          </ul>
        </div>

        <div v-if="analysis.baseOnlyKeywords.length > 0" class="mt-2 text-xs text-gray-600">
          Mots-clés de votre base absents de cette offre :
          {{ analysis.baseOnlyKeywords.slice(0, 12).join(', ') }}
        </div>
      </div>
    </template>

    <!-- Cases a cocher : experiences, missions, competences -->
    <div class="mt-4">
      <div class="flex items-center justify-between">
        <p class="text-sm font-semibold">Éléments à inclure dans le CV</p>
        <button
          type="button"
          class="rounded border border-gray-300 px-2 py-1 text-xs hover:bg-gray-50"
          @click="store.selectAll()"
        >
          Tout sélectionner
        </button>
      </div>

      <div v-for="exp in store.cv.experiences" :key="exp.id" class="mt-2 rounded border border-gray-200 p-2">
        <label class="flex items-center gap-2 text-sm font-medium">
          <input
            type="checkbox"
            :checked="store.selection.inclus.experiences.includes(exp.id)"
            @change="store.toggleExperience(exp.id)"
          />
          {{ exp.poste || 'Poste' }} — {{ exp.entreprise || 'Entreprise' }}
        </label>
        <div v-if="exp.missions.length > 0" class="ml-6 mt-1 space-y-1">
          <label
            v-for="mission in exp.missions"
            :key="mission.id"
            class="flex items-start gap-2 text-xs text-gray-600"
          >
            <input
              type="checkbox"
              class="mt-0.5"
              :checked="store.selection.inclus.missions.includes(mission.id)"
              @change="store.toggleMission(mission.id)"
            />
            <span>{{ mission.texte || '(mission vide)' }}</span>
          </label>
        </div>
      </div>

      <div v-for="[categorie, comps] in competencesParCategorie" :key="categorie" class="mt-2">
        <p class="text-xs font-semibold text-gray-600">{{ categorie }}</p>
        <div class="mt-1 flex flex-wrap gap-2">
          <label
            v-for="comp in comps"
            :key="comp.id"
            class="flex items-center gap-1 rounded border border-gray-200 px-2 py-1 text-xs"
          >
            <input
              type="checkbox"
              :checked="store.selection.inclus.competences.includes(comp.id)"
              @change="store.toggleCompetence(comp.id)"
            />
            {{ comp.nom || '(sans nom)' }}
          </label>
        </div>
      </div>
    </div>
  </section>
</template>