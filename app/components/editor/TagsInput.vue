<script setup lang="ts">
import { ref, watch } from 'vue'

/** Saisie de tags séparés par des virgules (ex. `nestjs, backend`). */
const props = defineProps<{ modelValue: string[] }>()
const emit = defineEmits<{ 'update:modelValue': [string[]] }>()

const text = ref(props.modelValue.join(', '))

watch(
  () => props.modelValue,
  (value) => {
    if (value.join(', ') !== text.value) text.value = value.join(', ')
  }
)

function commit() {
  const tags = text.value
    .split(',')
    .map((t) => t.trim().toLowerCase())
    .filter(Boolean)
  emit('update:modelValue', tags)
  text.value = tags.join(', ')
}
</script>

<template>
  <label class="block">
    <span class="text-xs font-semibold text-gray-600">Tags (séparés par des virgules)</span>
    <input
      v-model="text"
      type="text"
      placeholder="nestjs, backend, api"
      class="mt-1 w-full rounded border border-gray-300 px-2 py-1.5 text-sm focus:border-emerald-500 focus:outline-none"
      @change="commit"
      @blur="commit"
    />
  </label>
</template>