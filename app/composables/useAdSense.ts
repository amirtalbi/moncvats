/**
 * AdSense : configuration, consentement et chargement du script.
 *
 * - La clé client vient de runtimeConfig.public.adSenseClient, surchargeable
 *   au build via la variable d'environnement NUXT_PUBLIC_ADSENSE_CLIENT
 *   (voir .env.example et docs/adsense.md).
 * - Sans clé, aucun markup ni script n'est emis : le site reste propre.
 * - Le script n'est charge qu'apres consentement (RGPD / politique AdSense).
 */

const CONSENT_KEY = 'cv-ats:ads-consent'

export type ConsentState = 'granted' | 'denied' | null

/** A appeler depuis un setup de composant (contexte app Nuxt requis). */
export function adSenseClient(): string {
  const config = useRuntimeConfig()
  return (config.public.adSenseClient as string) ?? ''
}

export function hasAdsConfigured(client: string): boolean {
  return client.length > 0
}

export function getConsent(): ConsentState {
  if (typeof window === 'undefined') return null
  const value = window.localStorage.getItem(CONSENT_KEY)
  return value === 'granted' || value === 'denied' ? value : null
}

export function setConsent(state: Exclude<ConsentState, null>) {
  if (typeof window === 'undefined') return
  window.localStorage.setItem(CONSENT_KEY, state)
  window.dispatchEvent(new CustomEvent('adsense:consent', { detail: state }))
}

let scriptLoaded = false

/** Injecte le script AdSense une seule fois (apres consentement). */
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