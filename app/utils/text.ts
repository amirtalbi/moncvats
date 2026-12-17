/** Slug et normalisation de texte (mots-clés, noms de fichiers). */

/** Minuscule + suppression des accents : indispensable pour comparer
 * l'offre d'emploi aux tags sans lemmatisation (MVP, cf. §11 du CdC).
 * NFD décompose les accents ; le filtrage des caractères non autorisés
 * élimine les marks combinants restants. */
export function normalize(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    // Supprime les marks combinants (accents) sans les transformer en espace.
    .replace(/\p{Mark}+/gu, '')
    .replace(/[^a-z0-9+#./-]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

/** Slug ASCII pour noms de fichiers et URLs (accents supprimés). */
export function slugify(text: string): string {
  return normalize(text)
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

/** Nom de fichier du PDF : `Prenom-Nom-Poste.pdf`, sans accents ni espaces. */
export function pdfFilename(prenom: string, nom: string, titre: string): string {
  const parts = [prenom, nom, titre]
    .map(slugify)
    .filter(Boolean)
  return `${parts.join('-') || 'cv'}.pdf`
}

export function splitTags(raw: string): string[] {
  return raw
    .split(',')
    .map((t) => normalize(t).replace(/\s+/g, '-'))
    .filter(Boolean)
}

/** Tags déduits du texte d'une compétence (ex. "Node.js" -> node, nodejs). */
export function skillTags(nom: string): string[] {
  const n = normalize(nom)
  const tags = new Set<string>([n])
  if (n === 'node.js' || n === 'nodejs') tags.add('node')
  if (n === 'node' || n === 'nodejs') tags.add('node.js')
  if (n === 'javascript' || n === 'js') {
    tags.add('javascript')
    tags.add('js')
  }
  if (n === 'typescript' || n === 'ts') {
    tags.add('typescript')
    tags.add('ts')
  }
  return [...tags]
}