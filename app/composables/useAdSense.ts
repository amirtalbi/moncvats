/**
 * AdSense : configuration et chargement du script.
 *
 * - La clé client vient de runtimeConfig.public.adSenseClient, surchargeable
 *   au build via NUXT_PUBLIC_ADSENSE_CLIENT (voir .env.example, docs/adsense.md).
 * - Sans clé, aucun markup ni script n'est emis : le site reste propre.
 * - Le consentement (bandeau + Consent Mode v2) est gere par Cookiebot (CMP
 *   certifie) — script dans le head statique via useHead (app.vue). Le script
 *   AdSense est charge dans tous les cas ; Cookiebot decide de son execution et
 *   de la personnalisation des annonces selon le choix Accept/Decline.
 */

/** A appeler depuis un setup de composant (contexte app Nuxt requis). */
export function adSenseClient(): string {
  const config = useRuntimeConfig()
  return (config.public.adSenseClient as string) ?? ''
}

export function hasAdsConfigured(client: string): boolean {
  return client.length > 0
}

let scriptLoaded = false

/** Injecte le script AdSense une seule fois. */
export function loadAdSenseScript(client: string): void {
  if (typeof window === 'undefined' || scriptLoaded || !client) return
  scriptLoaded = true

  const script = document.createElement('script')
  script.async = true
  script.crossOrigin = 'anonymous'
  script.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${encodeURIComponent(client)}`
  document.head.appendChild(script)
}

/** Push d'un emplacement adsbygoogle (appele par AdSlot au montage). */
export function pushAdSlot(): void {
  if (typeof window === 'undefined') return
  const w = window as unknown as { adsbygoogle?: unknown[] }
  if (!w.adsbygoogle) w.adsbygoogle = []
  w.adsbygoogle.push({})
}