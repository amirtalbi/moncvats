<script setup lang="ts">
useSeoMeta({
  title: 'Politique de confidentialité',
  robots: 'index, follow'
})
</script>

<template>
  <div class="mx-auto max-w-3xl px-4 py-10">
    <h1 class="text-3xl font-bold">Politique de confidentialité</h1>

    <h2 class="mt-6 text-xl font-bold">Aucune collecte de données personnelles</h2>
    <p class="mt-2 text-gray-700">
      Le Générateur de CV ATS ne collecte aucune donnée personnelle : il n'y a ni compte, ni
      base de données serveur, ni envoi de vos informations. Votre base CV (nom, coordonnées,
      expériences, compétences) est stockée <strong>uniquement dans votre navigateur</strong>
      (localStorage) sur votre propre appareil.
    </p>

    <h2 class="mt-6 text-xl font-bold">Vos données restent chez vous</h2>
    <ul class="mt-2 list-disc space-y-1 pl-5 text-gray-700">
      <li>Effacement : videz le site depuis les réglages de votre navigateur, ou utilisez le bouton « Réinitialiser » de l'éditeur.</li>
      <li>Transfert : la fonction « Exporter la base (JSON) » produit un fichier que vous contrôles entièrement.</li>
      <li>Import : le fichier JSON importé est lu localement, jamais envoyé à un serveur.</li>
    </ul>

    <h2 class="mt-6 text-xl font-bold">Mesure d'audience</h2>
    <p class="mt-2 text-gray-700">
      Si une mesure d'audience est active, elle utilise un outil sans cookies
      (Plausible ou Umami auto-hébergé) : aucune donnée personnelle n'est collectée,
      aucune bannière cookies n'est requise. Les statistiques sont agrégées et anonymes.
    </p>

    <h2 class="mt-6 text-xl font-bold">Publicité</h2>
    <p class="mt-2 text-gray-700">
      La version gratuite peut afficher des publicités sur les pages de présentation uniquement,
      jamais dans l'éditeur. Aucun contenu de votre CV n'est partagé.
    </p>

    <h2 class="mt-6 text-xl font-bold">Contact</h2>
    <p class="mt-2 text-gray-700">
      Questions relatives à la confidentialité : contact@cv-ats.example.com
    </p>
  </div>
</template>