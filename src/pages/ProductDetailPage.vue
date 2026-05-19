<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ArrowLeft, ShoppingCart, Star } from '@element-plus/icons-vue'
import * as echarts from 'echarts'
import { getAllProducts, getProductById } from '../api/products'
import EmptyState from '../components/EmptyState.vue'
import LoadingSkeleton from '../components/LoadingSkeleton.vue'
import ProductCard from '../components/ProductCard.vue'
import QuantityPicker from '../components/QuantityPicker.vue'
import RatingStars from '../components/RatingStars.vue'
import { useCart } from '../composables/useCart'
import { useWishlist } from '../composables/useWishlist'
import type { Product, Review } from '../types'

const route = useRoute()
const router = useRouter()
const { addToCart } = useCart()
const { wishlist, addToWishlist } = useWishlist()

const product = ref<Product | null>(null)
const relatedProducts = ref<Product[]>([])
const isLoading = ref(true)
const error = ref('')
const selectedColor = ref('Graphite')
const selectedSize = ref('M')
const quantity = ref(1)
const activeImage = ref('')
const chartEl = ref<HTMLElement | null>(null)
let chart: echarts.ECharts | null = null

const colors = [
  { name: 'Graphite', value: '#111827' },
  { name: 'Ivory', value: '#f8fafc' },
  { name: 'Sage', value: '#84a98c' },
  { name: 'Cobalt', value: '#2563eb' },
]
const sizes = ['S', 'M', 'L', 'XL']

const reviews: Review[] = [
  { id: 1, customerName: 'Maya Chen', rating: 5, date: 'May 2, 2026', comment: 'Beautiful quality for the price. The detail and finish feel far more premium than expected.' },
  { id: 2, customerName: 'Jordan Ellis', rating: 4, date: 'Apr 24, 2026', comment: 'Arrived quickly and matched the listing. I would love one extra color option.' },
  { id: 3, customerName: 'Priya Sharma', rating: 5, date: 'Apr 17, 2026', comment: 'A reliable daily piece. It looks sharp, feels sturdy, and has held up well.' },
  { id: 4, customerName: 'Noah Carter', rating: 4, date: 'Apr 9, 2026', comment: 'Clean design and easy to style. The sizing selector made ordering straightforward.' },
  { id: 5, customerName: 'Elena Rossi', rating: 5, date: 'Mar 30, 2026', comment: 'Exactly what I hoped for. I saved a few related products for my next order.' },
]

const thumbnails = computed(() => {
  if (!product.value) return []
  return [
    { label: 'Main', image: product.value.image },
    { label: 'Detail', image: product.value.image },
    { label: 'Styled', image: product.value.image },
  ]
})

const isWishlisted = computed(() => (product.value ? wishlist.hasProduct(product.value.id) : false))

async function loadProduct() {
  isLoading.value = true
  error.value = ''
  try {
    const id = String(route.params.id)
    const [detail, allProducts] = await Promise.all([getProductById(id), getAllProducts()])
    product.value = detail
    activeImage.value = detail.image
    relatedProducts.value = allProducts
      .filter((item) => item.id !== detail.id)
      .sort((a, b) => Number(b.category === detail.category) - Number(a.category === detail.category))
      .slice(0, 4)
  } catch {
    error.value = 'We could not load this product. Please return to the catalog and try again.'
  } finally {
    isLoading.value = false
    if (product.value) {
      await nextTick()
      renderChart()
    }
  }
}

function renderChart() {
  if (!chartEl.value || !product.value) return
  chart?.dispose()
  chart = echarts.init(chartEl.value)
  const base = product.value.rating.count
  chart.setOption({
    grid: { left: 38, right: 16, top: 16, bottom: 28 },
    xAxis: {
      type: 'category',
      data: ['5 stars', '4 stars', '3 stars', '2 stars', '1 star'],
      axisLabel: { color: '#64748b' },
      axisLine: { lineStyle: { color: '#cbd5e1' } },
    },
    yAxis: {
      type: 'value',
      axisLabel: { color: '#64748b' },
      splitLine: { lineStyle: { color: '#e2e8f0' } },
    },
    tooltip: { trigger: 'axis' },
    series: [
      {
        type: 'bar',
        data: [
          Math.round(base * 0.46),
          Math.round(base * 0.27),
          Math.round(base * 0.16),
          Math.round(base * 0.07),
          Math.round(base * 0.04),
        ],
        itemStyle: { color: '#2563eb', borderRadius: [6, 6, 0, 0] },
      },
    ],
  })
}

function addCurrentToCart(event?: MouseEvent) {
  if (!product.value) return
  addToCart(product.value, quantity.value, selectedColor.value, selectedSize.value)

  if (event) {
    const image = document.querySelector('[data-detail-image]') as HTMLImageElement | null
    const cartAnchor = document.querySelector('[data-cart-anchor]')
    if (image && cartAnchor) {
      const from = image.getBoundingClientRect()
      const to = cartAnchor.getBoundingClientRect()
      const clone = image.cloneNode(true) as HTMLImageElement
      clone.className = 'fly-to-cart'
      clone.style.left = `${from.left + from.width / 2 - 36}px`
      clone.style.top = `${from.top + from.height / 2 - 36}px`
      clone.style.setProperty('--fly-end-x', `${to.left + to.width / 2 - 16}px`)
      clone.style.setProperty('--fly-end-y', `${to.top + to.height / 2 - 16}px`)
      document.body.appendChild(clone)
      window.setTimeout(() => clone.remove(), 780)
    }
  }
}

function saveProduct() {
  if (!product.value) return
  addToWishlist(product.value)
}

function resizeChart() {
  chart?.resize()
}

watch(() => route.params.id, loadProduct)
onMounted(() => {
  loadProduct()
  window.addEventListener('resize', resizeChart)
})
onBeforeUnmount(() => {
  chart?.dispose()
  window.removeEventListener('resize', resizeChart)
})
</script>

<template>
  <LoadingSkeleton v-if="isLoading" />
  <EmptyState
    v-else-if="error || !product"
    title="Product unavailable"
    :message="error"
    action-label="Back to shopping"
    @action="router.push('/')"
  />
  <section v-else class="space-y-10">
    <button class="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-brand-600 dark:text-slate-300" @click="router.back()">
      <ArrowLeft class="h-4 w-4" />
      Back
    </button>

    <div class="grid gap-8 lg:grid-cols-[minmax(0,1fr)_440px]">
      <div class="grid gap-4 md:grid-cols-[92px_minmax(0,1fr)]">
        <div class="order-2 flex gap-3 overflow-x-auto md:order-1 md:flex-col">
          <button
            v-for="thumb in thumbnails"
            :key="thumb.label"
            class="grid h-20 w-20 shrink-0 place-items-center rounded-lg border bg-white p-2 transition dark:bg-slate-900"
            :class="activeImage === thumb.image ? 'border-brand-600 shadow-sm' : 'border-slate-200 dark:border-slate-700'"
            @click="activeImage = thumb.image"
          >
            <img :src="thumb.image" :alt="thumb.label" class="max-h-full max-w-full object-contain" />
          </button>
        </div>
        <div class="order-1 grid min-h-[420px] place-items-center rounded-xl border border-slate-200 bg-white p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900 md:order-2">
          <img data-detail-image :src="activeImage" :alt="product.title" class="max-h-[460px] max-w-full object-contain" />
        </div>
      </div>

      <div class="rounded-xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <p class="text-sm font-semibold uppercase tracking-wide text-brand-600 dark:text-brand-100">{{ product.category }}</p>
        <h1 class="mt-3 text-3xl font-bold leading-tight tracking-tight text-slate-950 dark:text-white">{{ product.title }}</h1>
        <div class="mt-4 flex flex-wrap items-center justify-between gap-4">
          <RatingStars :rating="product.rating.rate" :count="product.rating.count" />
          <span class="text-3xl font-bold text-slate-950 dark:text-white">${{ product.price.toFixed(2) }}</span>
        </div>
        <p class="mt-5 leading-7 text-slate-600 dark:text-slate-300">{{ product.description }}</p>

        <div class="mt-7 space-y-5">
          <div>
            <p class="mb-3 text-sm font-semibold text-slate-700 dark:text-slate-200">Color: {{ selectedColor }}</p>
            <div class="flex gap-3">
              <button
                v-for="color in colors"
                :key="color.name"
                class="h-10 w-10 rounded-full border-2 transition"
                :class="selectedColor === color.name ? 'border-brand-600 ring-4 ring-brand-100 dark:ring-brand-500/20' : 'border-slate-200 dark:border-slate-700'"
                :style="{ backgroundColor: color.value }"
                :aria-label="color.name"
                @click="selectedColor = color.name"
              />
            </div>
          </div>
          <div>
            <p class="mb-3 text-sm font-semibold text-slate-700 dark:text-slate-200">Size</p>
            <div class="flex gap-2">
              <button
                v-for="size in sizes"
                :key="size"
                class="h-11 w-12 rounded-lg border text-sm font-semibold transition"
                :class="selectedSize === size ? 'border-brand-600 bg-brand-600 text-white' : 'border-slate-200 bg-white text-slate-700 hover:border-brand-600 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-300'"
                @click="selectedSize = size"
              >
                {{ size }}
              </button>
            </div>
          </div>
          <div>
            <p class="mb-3 text-sm font-semibold text-slate-700 dark:text-slate-200">Quantity</p>
            <QuantityPicker v-model="quantity" />
          </div>
        </div>

        <div class="mt-7 grid grid-cols-[1fr_auto] gap-3">
          <el-button type="primary" size="large" :icon="ShoppingCart" @click="addCurrentToCart">Add to Cart</el-button>
          <el-button size="large" :icon="Star" :type="isWishlisted ? 'danger' : 'default'" @click="saveProduct" />
        </div>
      </div>
    </div>

    <div class="grid gap-6 lg:grid-cols-[minmax(0,1fr)_420px]">
      <section class="rounded-xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <h2 class="text-xl font-bold text-slate-950 dark:text-white">Customer reviews</h2>
        <div class="mt-5 divide-y divide-slate-200 dark:divide-slate-800">
          <article v-for="review in reviews" :key="review.id" class="py-5 first:pt-0 last:pb-0">
            <div class="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 class="font-semibold text-slate-950 dark:text-white">{{ review.customerName }}</h3>
                <p class="text-sm text-slate-500 dark:text-slate-400">{{ review.date }}</p>
              </div>
              <RatingStars :rating="review.rating" compact />
            </div>
            <p class="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">{{ review.comment }}</p>
          </article>
        </div>
      </section>

      <section class="rounded-xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <h2 class="text-xl font-bold text-slate-950 dark:text-white">Rating breakdown</h2>
        <div ref="chartEl" class="mt-4 h-80 w-full" />
      </section>
    </div>

    <section>
      <div class="mb-4 flex items-center justify-between">
        <h2 class="text-xl font-bold text-slate-950 dark:text-white">Related products</h2>
      </div>
      <div class="flex gap-5 overflow-x-auto pb-3">
        <div v-for="item in relatedProducts" :key="item.id" class="w-72 shrink-0">
          <ProductCard
            :product="item"
            :is-wishlisted="wishlist.hasProduct(item.id)"
            @add-cart="addToCart"
            @add-wishlist="addToWishlist"
          />
        </div>
      </div>
    </section>
  </section>
</template>
