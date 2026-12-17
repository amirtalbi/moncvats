<script setup lang="ts">
useSeoMeta({
  title: 'Politique de confidentialité',
  robots: 'index, follow'
})
</script>

<template>
  <div class="mx-auto max-w-3xl px-4 py-10">
    <h1 class="text-3xl font-bold">Politique de confidentialité</h1>

    <h2 class="mt-6 text-xl font-bold">Vos données de CV restent chez vous</h2>
    <p class="mt-2 text-gray-700">
      Le Générateur de CV ATS ne collecte pas vos données de CV : il n'y a ni compte
      utilisateur, ni envoi de vos informations. Votre base CV (nom, coordonnées,
      expériences, compétences) est stockée <strong>uniquement dans votre navigateur</strong>
      (localStorage) sur votre propre appareil. Le site utilise en revanche des cookies
      publicitaires (voir la section Publicité ci-dessous).
    </p>

    <h2 class="mt-6 text-xl font-bold">Vos données restent chez vous</h2>
    <ul class="mt-2 list-disc space-y-1 pl-5 text-gray-700">
      <li>Effacement : videz le site depuis les réglages de votre navigateur, ou utilisez le bouton « Réinitialiser » de l'éditeur.</li>
      <li>Transfert : la fonction « Exporter la base (JSON) » produit un fichier que vous contrôles entièrement.</li>
      <li>Import : le fichier JSON importé est lu localement, jamais envoyé à un serveur.</li>
    </ul>

    <h2 class="mt-6 text-xl font-bold">Mesure d'audience (Umami, auto-hébergé)</h2>
    <p class="mt-2 text-gray-700">
      Le site utilise Umami, un outil de mesure d'audience <strong>auto-hébergé sur notre
      propre serveur</strong> : aucune donnée n'est envoyée à un tiers.
    </p>
    <ul class="mt-2 list-disc space-y-1 pl-5 text-gray-700">
      <li><strong>Aucun cookie</strong> n'est déposé : aucune bannière cookies n'est requise.</li>
      <li><strong>Votre adresse IP n'est pas stockée</strong> : elle sert uniquement au comptage
        anonyme des visiteurs (pays), puis est immédiatement jetée.</li>
      <li>Les statistiques sont <strong>agrégées et anonymes</strong> : pages consultées,
        provenance (moteur de recherche, lien direct…), pays, appareil et navigateur.
        L'identité d'une session est un code mathématique irréversible, jamais
        rattachable à une personne.</li>
      <li>Aucune donnée de votre CV n'est mesurée ni transmise.</li>
    </ul>

    <h2 class="mt-6 text-xl font-bold">Publicité</h2>
    <p class="mt-2 text-gray-700">
      La version gratuite affiche des publicités (Google AdSense) sur les pages de
      présentation uniquement, jamais dans l'éditeur. Aucun contenu de votre CV n'est
      partagé avec les annonceurs.
    </p>
    <ul class="mt-2 list-disc space-y-1 pl-5 text-gray-700">
      <li>Le consentement est géré par <strong>Cookiebot</strong> (CMP certifié), avec un
        bandeau <strong>Accepter / Refuser</strong>. Les publicités sont affichées dans
        tous les cas ; votre choix définit leur personnalisation.</li>
      <li><strong>Refuser</strong> : publicités <strong>non personnalisées</strong>
        (contextuelles, sans profilage, adresse IP tronquée par Google).</li>
      <li><strong>Accepter</strong> : Google AdSense peut déposer des cookies et utiliser
        vos données de navigation pour personnaliser les annonces.</li>
      <li>Votre choix est conservé dans votre navigateur.</li>
    </ul>

    <h2 class="mt-6 text-xl font-bold">Contact</h2>
    <p class="mt-2 text-gray-700">
      Questions relatives à la confidentialité : webinnov.paris@gmail.com
    </p>
  </div>
</template>