<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { adSenseClient, getConsent, setConsent } from '~/composables/useAdSense'

/**
 * Bandeau de consentement publicitaire (minimal).
 * - N'apparait que si AdSense est configure ET qu'aucun choix n'a ete fait.
 * - Production : remplacer par un CMP certifie (voir docs/adsense.md).
 */
const client = adSenseClient()
const show = ref(false)

onMounted(() => {
  show.value = client.length > 0 && getConsent() === null
})

function accept() {
  setConsent('granted')
  show.value = false
}

function refuse() {
  setConsent('denied')
  show.value = false
}
</script>

<template>
  <div
    v-if="show"
    class="no-print fixed inset-x-0 bottom-0 z-50 border-t border-gray-300 bg-gray-900 px-4 py-3 text-sm text-white"
    role="dialog"
    aria-label="Consentement publicitaire"
  >
    <div class="mx-auto flex max-w-4xl flex-wrap items-center justify-between gap-3">
      <p>
        Ce site diffuse des publicités (Google AdSense) pour rester gratuit.
        Votre choix est conservé dans votre navigateur.
        <NuxtLink to="/confidentialite" class="underline hover:text-emerald-400">
          Politique de confidentialité
        </NuxtLink>
      </p>
      <div class="flex gap-2">
        <button
          type="button"
          class="rounded bg-emerald-600 px-3 py-1.5 font-semibold text-white hover:bg-emerald-500"
          @click="accept"
        >
          Accepter les publicités
        </button>
        <button
          type="button"
          class="rounded border border-gray-500 px-3 py-1.5 hover:bg-gray-800"
          @click="refuse"
        >
          Refuser
        </button>
      </div>
    </div>
  </div>
</template>