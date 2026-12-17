/** Générateur d'identifiants simples et stables pour le MVP. */
let counter = 0

export function uid(prefix: string): string {
  counter += 1
  return `${prefix}-${Date.now().toString(36)}-${counter}`
}