/** Tests du store Pinia : export/import JSON (CA5), sélection, reset. */
import { createPinia, setActivePinia } from 'pinia'
import { useCvStore } from '../app/stores/cv'

let failures = 0
const check = (label: string, ok: boolean, detail = '') => {
  if (ok) console.log(`OK   ${label}`)
  else {
    failures++
    console.error(`FAIL ${label} ${detail}`)
  }
}

function deepEqual(a: unknown, b: unknown): boolean {
  if (a === b) return true
  if (typeof a !== 'object' || typeof b !== 'object' || a === null || b === null) return false
  if (Array.isArray(a) !== Array.isArray(b)) return false
  const ka = Object.keys(a as object)
  const kb = Object.keys(b as object)
  if (ka.length !== kb.length) return false
  return ka.every((k) =>
    deepEqual((a as Record<string, unknown>)[k], (b as Record<string, unknown>)[k])
  )
}

setActivePinia(createPinia())
const store = useCvStore()

// --- Chargement de l'exemple ---
store.loadSample()
check('loadSample : experiences chargees', store.cv.experiences.length === 2)
check('loadSample : competences chargees', store.cv.competences.length === 12)
check(
  'loadSample : selection synchronisee (tout inclus)',
  store.selection.inclus.experiences.length === 2 &&
    store.selection.inclus.competences.length === 12
)

// --- Export JSON (CA5) ---
const json = store.exportJson()
const parsed = JSON.parse(json)
check('exportJson : version 1', parsed.version === 1)
check('exportJson : profil present', !!parsed.profil && parsed.profil.nom === 'Benali')

// --- Reset puis import : restauration identique ---
store.resetAll()
check('resetAll : base vide', store.cv.experiences.length === 0 && store.cv.competences.length === 0)
const result = store.importJson(json)
check('importJson : succes', result.ok, result.error)
check(
  'importJson : base identique (CA5)',
  deepEqual(store.cv, parsed)
)
check(
  'importJson : selection resynchronisee',
  store.selection.inclus.experiences.length === 2 &&
    store.selection.inclus.competences.length === 12
)

// --- Imports invalides ---
check('importJson : JSON casse refuse', store.importJson('{pas du json').ok === false)
check('importJson : structure invalide refusee', store.importJson('{"version":1}').ok === false)

// --- toggles de selection ---
const expId = store.cv.experiences[0].id
store.toggleExperience(expId)
check('toggleExperience : exclusion', !store.selection.inclus.experiences.includes(expId))
store.toggleExperience(expId)
check('toggleExperience : re-inclusion', store.selection.inclus.experiences.includes(expId))
store.selectAll()
check('selectAll : tout inclus', store.selection.inclus.missions.length === 5)

console.log(failures === 0 ? '\nTous les tests store passent.' : `\n${failures} test(s) en échec.`)
process.exit(failures === 0 ? 0 : 1)