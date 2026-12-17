<script setup lang="ts">
// Thème : appliqué avant le paint (aucun flash). Défaut = préférence système ;
// le choix explicite du bouton (header) est mémorisé dans le localStorage.
const themeScript = `(function(){try{var s=localStorage.getItem('cv-ats:theme');var m=matchMedia('(prefers-color-scheme: dark)');document.documentElement.classList.toggle('dark',s?s==='dark':m.matches);m.addEventListener('change',function(e){var v=localStorage.getItem('cv-ats:theme');if(!v)document.documentElement.classList.toggle('dark',e.matches)})}catch(e){}})()`

useHead({
  script: [{ innerHTML: themeScript }]
})
</script>

<template>
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>