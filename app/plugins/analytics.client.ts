/**
 * Analytics Umami auto-hébergée : mesure d'audience anonyme.
 *
 * - Aucun cookie déposé par le tracker → exempté de consentement (CNIL),
 *   contrairement à AdSense : pas de bandeau supplémentaire.
 * - L'adresse IP n'est jamais stockée côté Umami ; l'identité de session est
 *   un hash irréversible (sel APP_SECRET). Seules des données agrégées sont
 *   conservées (pages vues, provenance, pays, navigateur).
 * - Sans NUXT_PUBLIC_UMAMI_SCRIPT_URL au build, aucun script n'est émis.
 * - Tableau de bord sur sous-domaine dédié, non indexé et non lié au site
 *   (voir DEPLOY.md §5).
 */
export default defineNuxtPlugin(() => {
  const config = useRuntimeConfig()
  const scriptUrl = (config.public.umamiScriptUrl as string) ?? ''
  if (!scriptUrl) return
  if (document.head.querySelector(`script[src="${scriptUrl}"]`)) return

  // data-domain : domaine du site sans « www », pour regrouper apex + www
  // sous une seule entrée dans le tableau de bord Umami.
  const siteUrl = (config.public.siteUrl as string) ?? ''
  let domain = ''
  try {
    if (siteUrl) domain = new URL(siteUrl).hostname
  } catch {
    domain = ''
  }
  domain = domain.replace(/^www\./, '') || window.location.hostname.replace(/^www\./, '')

  const script = document.createElement('script')
  script.defer = true
  script.src = scriptUrl
  script.dataset.domain = domain
  document.head.appendChild(script)
})