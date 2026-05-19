<script setup lang="ts">
import { StarFilled } from '@element-plus/icons-vue'

defineProps<{
  rating: number
  count?: number
  compact?: boolean
}>()
</script>

<template>
  <div class="flex items-center gap-2">
    <div class="flex items-center gap-0.5 text-amber-400">
      <StarFilled
        v-for="index in 5"
        :key="index"
        class="h-4 w-4"
        :class="index <= Math.round(rating) ? 'opacity-100' : 'opacity-25'"
      />
    </div>
    <span class="text-sm font-medium text-slate-700 dark:text-slate-300">{{ rating.toFixed(1) }}</span>
    <span v-if="count && !compact" class="text-sm text-slate-500 dark:text-slate-400">({{ count }})</span>
  </div>
</template>
