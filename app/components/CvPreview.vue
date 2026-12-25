<script setup lang="ts">
import { computed } from 'vue'
import { formatPeriode } from '~/utils/dates'
import type { CvData, SelectionOffre } from '~/types/cv'

/**
 * F3 — aperçu temps réel, même structure que le PDF exporté :
 * une colonne, sections standards, puces simples (contraintes ATS §4).
 */
const props = defineProps<{
  cv: CvData
  selection: SelectionOffre
}>()

const experiences = computed(() =>
  props.cv.experiences.filter((e) => props.selection.inclus.experiences.includes(e.id))
)

const competencesParCategorie = computed(() => {
  const map = new Map<string, string[]>()
  for (const c of props.cv.competences) {
    if (!props.selection.inclus.competences.includes(c.id)) continue
    const key = c.categorie || 'Compétences'
    const bucket = map.get(key) ?? []
    bucket.push(c.nom)
    map.set(key, bucket)
  }
  return [...map.entries()]
})

const contact = computed(() =>
  [props.cv.profil.email, props.cv.profil.telephone, props.cv.profil.ville]
    .filter(Boolean)
    .join(' · ')
)

const fullName = computed(() =>
  [props.cv.profil.prenom, props.cv.profil.nom].filter(Boolean).join(' ')
)
</script>

<template>
  <div class="cv-ats mx-auto w-full max-w-[760px] rounded-md border border-gray-300 p-8 shadow-sm">
    <!-- En-tete : contact dans le corps, jamais en en-tete/pied de page -->
    <h1>{{ fullName || 'Prénom Nom' }}</h1>
    <p v-if="cv.profil.titre" class="cv-title">{{ cv.profil.titre }}</p>
    <p v-if="contact" class="cv-contact">{{ contact }}</p>
    <p v-for="lien in cv.profil.liens" :key="lien.url || lien.label" class="cv-contact">
      <span v-if="lien.label">{{ lien.label }} : </span>{{ lien.url }}
    </p>
    <div class="cv-header-rule"></div>

    <template v-if="cv.profil.texte">
      <h2 class="cv-section-title">Profil</h2>
      <p class="cv-line">{{ cv.profil.texte }}</p>
    </template>

    <template v-if="experiences.length > 0">
      <h2 class="cv-section-title">Expériences professionnelles</h2>
      <div v-for="exp in experiences" :key="exp.id" class="cv-item">
        <p class="cv-item-head">{{ exp.poste || 'Poste' }}</p>
        <p class="cv-item-sub">
          <span v-if="exp.entreprise">{{ exp.entreprise }}</span>
          <span v-if="exp.entreprise && formatPeriode(exp.debut, exp.fin)"> · </span>
          <span class="cv-dates">{{ formatPeriode(exp.debut, exp.fin) }}</span>
        </p>
        <p
          v-for="mission in exp.missions.filter((m) => selection.inclus.missions.includes(m.id))"
          :key="mission.id"
          class="cv-bullet"
        >
          {{ mission.texte }}
        </p>
      </div>
    </template>

    <template v-if="cv.formations.length > 0">
      <h2 class="cv-section-title">Formation</h2>
      <div v-for="form in cv.formations" :key="form.id" class="cv-item">
        <p class="cv-item-head">{{ form.etablissement || 'Établissement' }}</p>
        <p v-if="form.diplome" class="cv-line">{{ form.diplome }}</p>
        <p class="cv-dates">{{ formatPeriode(form.debut, form.fin) }}</p>
      </div>
    </template>

    <template v-if="competencesParCategorie.length > 0">
      <h2 class="cv-section-title">Compétences</h2>
      <p v-for="[categorie, noms] in competencesParCategorie" :key="categorie" class="cv-line">
        <strong>{{ categorie }} :</strong> {{ noms.join(', ') }}
      </p>
    </template>
  </div>
</template>