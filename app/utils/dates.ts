/** Formatage cohérent des dates : `AAAA-MM` (saisie) -> `MM/AAAA` (rendu). */

const MOIS_COURTS = [
  'Jan', 'Fev', 'Mar', 'Avr', 'Mai', 'Jui', 'Jul', 'Aou', 'Sep', 'Oct', 'Nov', 'Dec'
]

export function formatDate(value: string): string {
  if (!value) return ''
  const match = /^(\d{4})-(\d{2})$/.exec(value.trim())
  if (match) {
    const [, year, month] = match
    const m = Number(month)
    if (m >= 1 && m <= 12) return `${String(m).padStart(2, '0')}/${year}`
    return value
  }
  if (/^\d{4}$/.test(value.trim())) return value.trim()
  return value
}

/** "MM/AAAA" pour une expérience ; "Aujourd'hui" si la fin est vide. */
export function formatPeriode(debut: string, fin: string): string {
  const d = formatDate(debut)
  const f = fin ? formatDate(fin) : "Aujourd'hui"
  if (d && f) return `${d} - ${f}`
  return d || f || ''
}