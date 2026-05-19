<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{
  categories: string[]
  selectedCategory: string
  priceRange: [number, number]
  maxPrice: number
  sortBy: string
}>()

const emit = defineEmits<{
  'update:selectedCategory': [value: string]
  'update:priceRange': [value: [number, number]]
  'update:sortBy': [value: string]
}>()

const categoryOptions = computed(() => ['all', ...props.categories])

function formatPrice(value: number) {
  return `$${value}`
}
</script>

<template>
  <aside id="categories" class="mb-6 rounded-xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
    <div class="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
      <div class="min-w-0 flex-1">
        <div class="mb-3 flex items-center justify-between">
          <h2 class="text-sm font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">Categories</h2>
        </div>
        <div class="flex gap-2 overflow-x-auto pb-1">
          <button
            v-for="category in categoryOptions"
            :key="category"
            class="whitespace-nowrap rounded-full border px-4 py-2 text-sm font-medium capitalize transition"
            :class="
              selectedCategory === category
                ? 'border-brand-600 bg-brand-600 text-white shadow-sm'
                : 'border-slate-200 bg-white text-slate-600 hover:border-brand-500 hover:text-brand-600 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-300'
            "
            @click="emit('update:selectedCategory', category)"
          >
            {{ category }}
          </button>
        </div>
      </div>

      <div class="grid gap-5 sm:grid-cols-2 lg:w-[520px]">
        <div>
          <label class="mb-2 block text-sm font-semibold text-slate-700 dark:text-slate-200">
            Price range
          </label>
          <el-slider
            :model-value="priceRange"
            range
            :min="0"
            :max="maxPrice"
            :format-tooltip="formatPrice"
            @update:model-value="emit('update:priceRange', $event as [number, number])"
          />
          <div class="flex justify-between text-xs font-medium text-slate-500 dark:text-slate-400">
            <span>${{ priceRange[0] }}</span>
            <span>${{ priceRange[1] }}</span>
          </div>
        </div>
        <div>
          <label class="mb-2 block text-sm font-semibold text-slate-700 dark:text-slate-200">Sort by</label>
          <el-select
            :model-value="sortBy"
            class="w-full"
            size="large"
            @update:model-value="emit('update:sortBy', $event)"
          >
            <el-option label="Featured" value="featured" />
            <el-option label="Price: Low to High" value="price-asc" />
            <el-option label="Price: High to Low" value="price-desc" />
            <el-option label="Top Rated" value="rating-desc" />
          </el-select>
        </div>
      </div>
    </div>
  </aside>
</template>
