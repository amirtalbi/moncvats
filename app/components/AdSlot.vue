<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { adSenseClient, pushAdSlot } from '~/composables/useAdSense'

/**
 * Emplacement publicitaire AdSense.
 * - Rien ne sera emis tant que NUXT_PUBLIC_ADSENSE_CLIENT n'est pas configure au build.
 * - Affiche dans tous les cas de consentement : les pubs restent visibles, seul
 *   leur caractere personnalise depend du choix (Consent Mode — voir useAdSense).
 * - Jamais place dans l'editeur (CdC §10).
 */
const props = defineProps<{
  slot: string
  format?: 'auto' | 'rectangle' | 'horizontal'
}>()

const client = adSenseClient()
const visible = ref(false)

onMounted(() => {
  if (!client || visible.value) return
  visible.value = true
  // Lancement de l'emplacement (le script peut etre deja charge ou en cours).
  pushAdSlot()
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