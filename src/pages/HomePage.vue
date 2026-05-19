<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue'
import { Refresh } from '@element-plus/icons-vue'
import { useRoute } from 'vue-router'
import ProductFilters from '../components/ProductFilters.vue'
import ProductGrid from '../components/ProductGrid.vue'
import LoadingSkeleton from '../components/LoadingSkeleton.vue'
import EmptyState from '../components/EmptyState.vue'
import { useProducts } from '../composables/useProducts'
import { useCart } from '../composables/useCart'
import { useWishlist } from '../composables/useWishlist'

const route = useRoute()
const { products, categories, isLoading, error, maxPrice, loadProducts } = useProducts()
const { addToCart } = useCart()
const { wishlist, addToWishlist } = useWishlist()

const selectedCategory = ref('all')
const priceRange = ref<[number, number]>([0, 500])
const sortBy = ref('featured')

const searchQuery = computed(() => String(route.query.q ?? '').toLowerCase())
const wishlistIds = computed(() => wishlist.items.map((item) => item.product.id))

const filteredProducts = computed(() => {
  const sorted = products.value
    .filter((product) => selectedCategory.value === 'all' || product.category === selectedCategory.value)
    .filter((product) => product.title.toLowerCase().includes(searchQuery.value))
    .filter((product) => product.price >= priceRange.value[0] && product.price <= priceRange.value[1])
    .slice()

  if (sortBy.value === 'price-asc') sorted.sort((a, b) => a.price - b.price)
  if (sortBy.value === 'price-desc') sorted.sort((a, b) => b.price - a.price)
  if (sortBy.value === 'rating-desc') sorted.sort((a, b) => b.rating.rate - a.rating.rate)

  return sorted
})

watch(maxPrice, (value) => {
  priceRange.value = [0, value]
})

onMounted(loadProducts)
</script>

<template>
  <section class="space-y-6">
    <div class="flex flex-col justify-between gap-4 md:flex-row md:items-end">
      <div>
        <p class="text-sm font-semibold uppercase tracking-wide text-brand-600 dark:text-brand-100">Curated storefront</p>
        <h1 class="mt-2 text-3xl font-bold tracking-tight text-slate-950 dark:text-white sm:text-4xl">
          Discover polished essentials
        </h1>
        <p class="mt-3 max-w-2xl text-slate-600 dark:text-slate-300">
          Explore products from FakeStoreAPI with portfolio-grade filters, persistence, checkout flow, and responsive UI.
        </p>
      </div>
      <div class="rounded-xl border border-slate-200 bg-white px-5 py-4 text-sm shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <span class="font-semibold text-slate-950 dark:text-white">{{ filteredProducts.length }}</span>
        <span class="text-slate-500 dark:text-slate-400"> products showing</span>
      </div>
    </div>

    <ProductFilters
      v-model:selected-category="selectedCategory"
      v-model:price-range="priceRange"
      v-model:sort-by="sortBy"
      :categories="categories"
      :max-price="maxPrice"
    />

    <LoadingSkeleton v-if="isLoading" />

    <EmptyState
      v-else-if="error"
      title="Something stalled"
      :message="error"
      action-label="Retry"
      @action="loadProducts"
    >
      <template #icon>
        <Refresh />
      </template>
    </EmptyState>

    <EmptyState
      v-else-if="filteredProducts.length === 0"
      title="No matching products"
      message="Try adjusting search, category, price range, or sorting to bring more products back into view."
    />

    <ProductGrid
      v-else
      :products="filteredProducts"
      :wishlist-ids="wishlistIds"
      @add-cart="addToCart"
      @add-wishlist="addToWishlist"
    />
  </section>
</template>
