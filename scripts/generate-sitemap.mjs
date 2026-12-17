/**
 * Genere public/sitemap.xml a partir des pages indexables (CdC §3.2).
 * Le site est statique : pas de route serveur, on ecrit le fichier au build.
 */
import { readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const BASE = process.env.SITE_URL || 'https://mon-cv-ats.fr'

// Source unique des métiers : app/data/metiers.ts (extraction des slugs, pas de duplication).
const metiersSrc = readFileSync(join(root, 'app', 'data', 'metiers.ts'), 'utf8')
const METIER_SLUGS = [...metiersSrc.matchAll(/slug:\s*'([^']+)'/g)].map((m) => m[1])

const routes = [
  '/',
  '/modele-cv-ats',
  '/cv-ats-developpeur',
  ...METIER_SLUGS.map((slug) => `/cv-ats-${slug}`),
  '/testeur-ats',
  '/guides/cv-ats',
  '/guides/erreurs-cv-ats',
  '/exemples',
  '/a-propos',
  '/mentions-legales',
  '/confidentialite'
]

const today = new Date().toISOString().slice(0, 10)
const xml = [
  '<?xml version="1.0" encoding="UTF-8">',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...routes.map(
    (r) =>
      `  <url><loc>${BASE}${r === '/' ? '/' : r}</loc><lastmod>${today}</lastmod><changefreq>monthly</changefreq><priority>${r === '/' ? '1.0' : '0.8'}</priority></url>`
  ),
  '</urlset>',
  ''
].join('\n')

writeFileSync(join(root, 'public', 'sitemap.xml'), xml, 'utf8')
console.log(`sitemap.xml genere (${routes.length} URLs)`)