/**
 * Cookiebot : CMP certifie (bandeau de consentement + Consent Mode v2).
 *
 * - Gere le bandeau (Accept/Decline), le stockage du consentement et la
 *   transmission de l'etat a Google (AdSense) — remplace notre bandeau maison.
 * - `data-blockingmode="auto"` : Cookiebot bloque les scripts publicitaires
 *   tant que le consentement n'est pas donne.
 * - Identifiant du compte (`data-cbid`) lu au build depuis
 *   NUXT_PUBLIC_COOKIEBOT_ID (.env). Sans valeur, aucun bandeau n'est emis.
 *   Voir docs/adsense.md §5.
 */
export default defineNuxtPlugin(() => {
  const config = useRuntimeConfig()
  const cbid = (config.public.cookiebotId as string) ?? ''
  if (!cbid) return
  if (document.getElementById('Cookiebot')) return

  const script = document.createElement('script')
  script.id = 'Cookiebot'
  script.src = 'https://consent.cookiebot.com/uc.js'
  script.dataset.cbid = cbid
  script.dataset.blockingmode = 'auto'
  script.type = 'text/javascript'
  document.head.appendChild(script)
})