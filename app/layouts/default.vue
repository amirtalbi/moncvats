<template>
  <div class="min-h-screen flex flex-col bg-gray-50 text-gray-900">
    <header class="no-print border-b border-gray-200 bg-white">
      <div class="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
        <NuxtLink to="/" class="font-bold text-lg">
          CV&nbsp;<span class="text-emerald-600">ATS</span>
        </NuxtLink>
        <nav class="flex items-center gap-4 text-sm">
          <NuxtLink to="/modele-cv-ats" class="hover:text-emerald-600">Modèle CV ATS</NuxtLink>
          <NuxtLink
            to="/editeur"
            class="rounded-md bg-emerald-600 px-3 py-1.5 font-semibold text-white hover:bg-emerald-700"
          >
            Créer mon CV
          </NuxtLink>
        </nav>
      </div>
    </header>

    <main class="flex-1">
      <slot />
    </main>

    <footer class="no-print border-t border-gray-200 bg-white">
      <div class="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-4 text-sm text-gray-500">
        <p>Générateur de CV compatible ATS — gratuit, sans compte, données conservées dans votre navigateur.</p>
        <nav class="flex gap-4">
          <NuxtLink to="/mentions-legales" class="hover:text-emerald-600">Mentions légales</NuxtLink>
          <NuxtLink to="/confidentialite" class="hover:text-emerald-600">Confidentialité</NuxtLink>
        </nav>
      </div>
    </footer>
  </div>
</template>