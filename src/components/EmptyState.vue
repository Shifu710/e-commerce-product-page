<script setup lang="ts">
import { ShoppingBag } from '@element-plus/icons-vue'

withDefaults(
  defineProps<{
    title: string
    message: string
    actionLabel?: string
  }>(),
  {
    actionLabel: '',
  },
)

defineEmits<{
  action: []
}>()
</script>

<template>
  <section class="grid min-h-80 place-items-center rounded-xl border border-dashed border-slate-300 bg-white/70 p-8 text-center dark:border-slate-700 dark:bg-slate-900/70">
    <div class="max-w-md">
      <div class="mx-auto mb-5 grid h-24 w-24 place-items-center rounded-full bg-brand-50 text-brand-600 dark:bg-brand-500/10 dark:text-brand-100">
        <ShoppingBag class="h-11 w-11" />
      </div>
      <h2 class="text-xl font-semibold text-slate-950 dark:text-white">{{ title }}</h2>
      <p class="mt-2 text-sm leading-6 text-slate-500 dark:text-slate-400">{{ message }}</p>
      <el-button v-if="actionLabel" class="mt-6" type="primary" size="large" @click="$emit('action')">
        {{ actionLabel }}
      </el-button>
    </div>
  </section>
</template>
