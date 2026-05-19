<script setup lang="ts">
import { Minus, Plus } from '@element-plus/icons-vue'

const model = defineModel<number>({ required: true })

function decrease() {
  model.value = Math.max(1, model.value - 1)
}
</script>

<template>
  <div class="inline-flex h-11 items-center overflow-hidden rounded-lg border border-slate-200 bg-white dark:border-slate-700 dark:bg-slate-900">
    <button
      class="grid h-11 w-11 place-items-center text-slate-600 transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40 dark:text-slate-300 dark:hover:bg-slate-800"
      :disabled="model <= 1"
      aria-label="Decrease quantity"
      @click="decrease"
    >
      <Minus class="h-4 w-4" />
    </button>
    <span class="min-w-10 px-3 text-center text-sm font-semibold">{{ model }}</span>
    <button
      class="grid h-11 w-11 place-items-center text-slate-600 transition hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
      aria-label="Increase quantity"
      @click="model++"
    >
      <Plus class="h-4 w-4" />
    </button>
  </div>
</template>
