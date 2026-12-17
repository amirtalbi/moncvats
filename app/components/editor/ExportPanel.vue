<script setup lang="ts">
import { ref } from 'vue'
import { useCvStore } from '~/stores/cv'
import { buildCvPdf } from '~/lib/cvPdf'

/**
 * F4 + F5 : export PDF (jsPDF, texte sélectionnable), export/import JSON,
 * chargement de l'exemple, reinitialisation.
 */
const store = useCvStore()

const message = ref('')
const overflowWarning = ref(false)
const fileInput = ref<HTMLInputElement | null>(null)

function exportPdf() {
  const { doc, filename, overflow } = buildCvPdf(store.cv, store.selection)
  doc.save(filename)
  overflowWarning.value = overflow
  message.value = `PDF généré : ${filename}`
}

function exportJson() {
  const blob = new Blob([store.exportJson()], { type: 'application/json' })
  const url = URL.createObjectURL(blob)
  const anchor = document.createElement('a')
  anchor.href = url
  anchor.download = 'base-cv-ats.json'
  anchor.click()
  URL.revokeObjectURL(url)
  message.value = 'Base CV exportée en JSON.'
}

async function importJson(event: Event) {
  const input = event.target as HTMLInputElement
  const file = input.files?.[0]
  if (!file) return
  const text = await file.text()
  const result = store.importJson(text)
  message.value = result.ok ? 'Base CV importée.' : `Erreur : ${result.error ?? 'import impossible'}`
  input.value = ''
}

function reset() {
  if (window.confirm('Effacer toute la base CV ? Cette action est irréversible.')) {
    store.resetAll()
    message.value = 'Base réinitialisée.'
  }
}
</script>

<template>
  <section class="rounded-lg border border-gray-200 bg-white p-4">
    <h2 class="font-semibold">6. Export et sauvegarde</h2>

    <p v-if="overflowWarning" class="mt-2 rounded bg-amber-50 p-2 text-sm text-amber-700">
      Attention : le contenu dépasse 2 pages. Retirez des missions ou compétences pour respecter
      la limite ATS (deux pages maximum).
    </p>

    <div class="mt-3 flex flex-wrap gap-2">
      <button
        type="button"
        class="rounded bg-emerald-600 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-700"
        @click="exportPdf"
      >
        Exporter le PDF
      </button>
      <button
        type="button"
        class="rounded border border-gray-300 px-3 py-2 text-sm hover:bg-gray-50"
        @click="exportJson"
      >
        Exporter la base (JSON)
      </button>
      <button
        type="button"
        class="rounded border border-gray-300 px-3 py-2 text-sm hover:bg-gray-50"
        @click="fileInput?.click()"
      >
        Importer une base (JSON)
      </button>
      <button
        type="button"
        class="rounded border border-gray-300 px-3 py-2 text-sm hover:bg-gray-50"
        @click="store.loadSample()"
      >
        Charger l'exemple
      </button>
      <button
        type="button"
        class="rounded border border-red-200 px-3 py-2 text-sm text-red-600 hover:bg-red-50"
        @click="reset"
      >
        Reinitialiser
      </button>
    </div>

    <input
      ref="fileInput"
      type="file"
      accept="application/json,.json"
      class="hidden"
      @change="importJson"
    />

    <p v-if="message" class="mt-2 text-sm text-gray-600">{{ message }}</p>
    <p class="mt-2 text-xs text-gray-500">
      Sauvegarde automatique dans votre navigateur (localStorage). Exportez la base en JSON pour
      la transférer sur un autre appareil.
    </p>
  </section>
</template>