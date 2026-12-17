<script setup lang="ts">
useSeoMeta({
  title: 'Mentions légales',
  robots: 'index, follow'
})
</script>

<template>
  <div class="mx-auto max-w-3xl px-4 py-10">
    <h1 class="text-3xl font-bold">Mentions légales</h1>

    <h2 class="mt-6 text-xl font-bold">Éditeur du site</h2>
    <p class="mt-2 text-gray-700">
      Le Générateur de CV ATS est un service en ligne édité à titre personnel.
      Contact : contact@cv-ats.example.com
    </p>

    <h2 class="mt-6 text-xl font-bold">Hébergement</h2>
    <p class="mt-2 text-gray-700">
      Le site est hébergé sur un serveur OVH (VPS), conteneurisé via Docker.
      Aucune donnée utilisateur n'est stockée sur les serveurs de l'éditeur.
    </p>

    <h2 class="mt-6 text-xl font-bold">Propriété intellectuelle</h2>
    <p class="mt-2 text-gray-700">
      L'ensemble du site (structure, textes, modèles) est protégé par le droit d'auteur.
      Les CV que vous créez appartiennent entièrement à vous : vous pouvez les exporter,
      les copier et les réutiliser librement.
    </p>

    <h2 class="mt-6 text-xl font-bold">Responsabilité</h2>
    <p class="mt-2 text-gray-700">
      Le service est fourni « en l'état ». La compatibilité ATS dépend des logiciels de
      recrutement utilisés par les employeurs ; nous ne garantissons pas le résultat de
      chaque parseur. Vérifiez toujours votre PDF par copier-coller avant envoi.
    </p>
  </div>
</template>