<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'
import { adSenseClient, getConsent, pushAdSlot } from '~/composables/useAdSense'

/**
 * Emplacement publicitaire AdSense.
 * - Rien ne sera emis tant que NUXT_PUBLIC_ADSENSE_CLIENT n'est pas configure au build.
 * - Rien ne sera emis tant que l'utilisateur n'a pas accepte le consentement.
 * - Jamais place dans l'editeur (CdC §10).
 */
const props = defineProps<{
  slot: string
  format?: 'auto' | 'rectangle' | 'horizontal'
}>()

const client = adSenseClient()
const visible = ref(false)

function showSlot() {
  if (!client || visible.value || getConsent() !== 'granted') return
  visible.value = true
  // Lancement de l'emplacement (le script peut etre deja charge ou en cours).
  pushAdSlot()
}

onMounted(() => {
  showSlot()
  // Acceptation du consentement sans rechargement de page.
  window.addEventListener('adsense:consent', showSlot)
})

onUnmounted(() => {
  window.removeEventListener('adsense:consent', showSlot)
})
</script>

<template>
  <div v-if="visible" class="my-6 text-center" aria-label="Publicité">
    <ins
      class="adsbygoogle"
      :data-ad-client="client"
      :data-ad-slot="slot"
      :data-ad-format="format || 'auto'"
      data-full-width-responsive="true"
      style="display: block"
    />
  </div>
</template>