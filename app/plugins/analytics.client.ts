/**
 * Analytics Umami auto-hébergée : mesure d'audience anonyme.
 *
 * - Aucun cookie déposé par le tracker → exempté de consentement (CNIL),
 *   contrairement à AdSense : pas de bandeau supplémentaire.
 * - L'adresse IP n'est jamais stockée côté Umami ; l'identité de session est
 *   un hash irréversible (sel APP_SECRET). Seules des données agrégées sont
 *   conservées (pages vues, provenance, pays, navigateur).
 * - Umami v3 attribue les pageviews par UUID (`data-website-id`) : apex et www
 *   sont regroupés automatiquement. Le tracker exige NUXT_PUBLIC_UMAMI_SCRIPT_URL
 *   ET NUXT_PUBLIC_UMAMI_WEBSITE_ID au build — sans les deux, aucun script n'est émis.
 * - Tableau de bord sur sous-domaine dédié, non indexé et non lié au site
 *   (voir DEPLOY.md §5).
 */
export default defineNuxtPlugin(() => {
  const config = useRuntimeConfig()
  const scriptUrl = (config.public.umamiScriptUrl as string) ?? ''
  const websiteId = (config.public.umamiWebsiteId as string) ?? ''
  if (!scriptUrl || !websiteId) return
  if (document.head.querySelector(`script[src="${scriptUrl}"]`)) return

  const script = document.createElement('script')
  script.defer = true
  script.src = scriptUrl
  script.dataset.websiteId = websiteId
  document.head.appendChild(script)
})