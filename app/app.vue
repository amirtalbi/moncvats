<script setup lang="ts">
const config = useRuntimeConfig()
const cookiebotId = (config.public.cookiebotId as string) ?? ''
const gtmId = (config.public.gtmId as string) ?? ''
const adSenseClient = (config.public.adSenseClient as string) ?? ''

// Thème : appliqué avant le paint (aucun flash). Défaut = préférence système ;
// le choix explicite du bouton (header) est mémorisé dans le localStorage.
const themeScript = `(function(){try{var s=localStorage.getItem('cv-ats:theme');var m=matchMedia('(prefers-color-scheme: dark)');document.documentElement.classList.toggle('dark',s?s==='dark':m.matches);m.addEventListener('change',function(e){var v=localStorage.getItem('cv-ats:theme');if(!v)document.documentElement.classList.toggle('dark',e.matches)})}catch(e){}})()`

// Cookiebot (CMP certifié) : script dans le head STATIQUE (pas injecté après
// coup) pour que le scanner Cookiebot le détecte. Attributs data-* rendus par
// unhead. Sans cbid, aucun script émis.
const cookiebotScript = cookiebotId
  ? [
      {
        src: 'https://consent.cookiebot.com/uc.js',
        type: 'text/javascript',
        'data-cbid': cookiebotId,
        'data-blockingmode': 'auto'
      }
    ]
  : []

// Consent Mode v2 (Cookiebot) : état par défaut « denied » à poser AVANT le
// conteneur GTM, pour qu'AdSense ne dépose aucun cookie avant le choix de
// l'utilisateur. data-cookieconsent="ignore" : Cookiebot ne bloque pas ce script
// (il doit toujours s'exécuter pour fixer le refus par défaut). Émis dès qu'un
// tag Google (GTM ou AdSense) est configuré.
const consentDefaultScript =
  gtmId || adSenseClient
    ? {
        innerHTML:
          'window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag("consent","default",{ad_personalization:"denied",ad_storage:"denied",ad_user_data:"denied",analytics_storage:"denied",functionality_storage:"denied",personalization_storage:"denied",security_storage:"granted",wait_for_update:500});gtag("set","ads_data_redaction",true);gtag("set","url_passthrough",false);',
        'data-cookieconsent': 'ignore'
      }
    : null

// Google Tag Manager : conteneur qui reçoit le signal de consentement de
// Cookiebot (Consent Mode v2) et le transmet à AdSense. Snippet standard dans le
// head. Sans gtmId, aucun conteneur n'est chargé.
const gtmScript = gtmId
  ? `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f)})(window,document,'script','dataLayer','${gtmId}')`
  : ''

useHead({
  script: [
    { innerHTML: themeScript },
    ...(consentDefaultScript ? [consentDefaultScript] : []),
    ...(gtmScript ? [{ innerHTML: gtmScript }] : []),
    ...cookiebotScript
  ]
})
</script>

<template>
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>