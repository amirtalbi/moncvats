<script setup lang="ts">
import { onMounted, onUnmounted } from 'vue'
import { adSenseClient, getConsent, loadAdSenseScript } from '~/composables/useAdSense'

const adClient = adSenseClient()

const isDark = ref(false)

// Bascule thème : classe .dark + choix mémorisé (état initial posé avant le
// paint par le script inline de app.vue).
function toggleTheme() {
  const dark = !document.documentElement.classList.contains('dark')
  document.documentElement.classList.toggle('dark', dark)
  localStorage.setItem('cv-ats:theme', dark ? 'dark' : 'light')
  isDark.value = dark
}

// Charge le script AdSense uniquement si configure + consentement accorde.
function syncAdsScript() {
  if (adClient && getConsent() === 'granted') loadAdSenseScript(adClient)
}

function onConsentChange() {
  syncAdsScript()
}

onMounted(() => {
  isDark.value = document.documentElement.classList.contains('dark')
  syncAdsScript()
  window.addEventListener('adsense:consent', onConsentChange)
})

onUnmounted(() => {
  window.removeEventListener('adsense:consent', onConsentChange)
})
</script>

<template>
  <div class="min-h-screen flex flex-col bg-gray-50 text-gray-900">
    <header class="no-print border-b border-gray-200 bg-white">
      <div class="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4">
        <NuxtLink to="/" class="font-display text-lg font-bold tracking-tight">
          mon-cv-ats<span class="text-gray-600">.fr</span>
        </NuxtLink>
        <nav class="flex items-center gap-5 text-sm">
          <NuxtLink to="/testeur-ats" class="link">Testeur ATS</NuxtLink>
          <NuxtLink to="/modele-cv-ats" class="hover:underline">Modèle</NuxtLink>
          <NuxtLink to="/editeur" class="btn btn-mark">Créer mon CV</NuxtLink>
          <button
            type="button"
            class="rounded border border-gray-300 px-2 py-1 text-sm leading-none"
            :aria-label="isDark ? 'Activer le mode clair' : 'Activer le mode sombre'"
            :title="isDark ? 'Mode clair' : 'Mode sombre'"
            @click="toggleTheme"
          >
            {{ isDark ? '☀' : '☾' }}
          </button>
        </nav>
      </div>
    </header>

    <main class="flex-1">
      <slot />
    </main>

    <AdConsentBar />

    <footer class="no-print rule bg-white">
      <div class="mx-auto max-w-6xl px-4 py-6">
        <div class="flex flex-wrap items-center justify-between gap-4 text-sm text-gray-600">
          <p>Gratuit, sans compte, données conservées dans votre navigateur.</p>
          <nav class="flex flex-wrap gap-5">
            <NuxtLink to="/testeur-ats" class="hover:text-gray-900">Testeur ATS</NuxtLink>
            <NuxtLink to="/exemples" class="hover:text-gray-900">Exemples</NuxtLink>
            <NuxtLink to="/a-propos" class="hover:text-gray-900">À propos</NuxtLink>
            <NuxtLink to="/mentions-legales" class="hover:text-gray-900">Mentions légales</NuxtLink>
            <NuxtLink to="/confidentialite" class="hover:text-gray-900">Confidentialité</NuxtLink>
          </nav>
        </div>
      </div>
    </footer>
  </div>
</template>