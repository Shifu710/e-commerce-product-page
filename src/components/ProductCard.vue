<script setup lang="ts">
import { ShoppingCart, Star } from '@element-plus/icons-vue'
import { useRouter } from 'vue-router'
import type { Product } from '../types'
import RatingStars from './RatingStars.vue'

const props = defineProps<{
  product: Product
  isWishlisted?: boolean
}>()

const emit = defineEmits<{
  addCart: [product: Product]
  addWishlist: [product: Product]
}>()

const router = useRouter()

function flyImage(event: MouseEvent) {
  const target = event.currentTarget as HTMLElement
  const card = target.closest('[data-product-card]')
  const image = card?.querySelector('img')
  const cartAnchor = document.querySelector('[data-cart-anchor]')
  if (!image || !cartAnchor) return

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

function addCart(event: MouseEvent) {
  flyImage(event)
  emit('addCart', props.product)
}
</script>

<template>
  <article
    data-product-card
    class="group flex h-full cursor-pointer flex-col rounded-xl border border-slate-200 bg-white p-4 shadow-sm transition duration-200 hover:-translate-y-1 hover:border-brand-200 hover:shadow-soft dark:border-slate-800 dark:bg-slate-900 dark:hover:border-brand-700"
    @click="router.push({ name: 'product-detail', params: { id: product.id } })"
  >
    <div class="relative grid aspect-[4/3] place-items-center rounded-lg bg-slate-50 p-5 dark:bg-slate-950">
      <img :src="product.image" :alt="product.title" class="max-h-full max-w-full object-contain transition duration-300 group-hover:scale-105" />
      <button
        class="absolute right-3 top-3 grid h-10 w-10 place-items-center rounded-full border border-slate-200 bg-white text-slate-500 shadow-sm transition hover:border-rose-200 hover:text-rose-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
        :class="{ '!border-rose-200 !text-rose-500': isWishlisted }"
        aria-label="Add to wishlist"
        @click.stop="emit('addWishlist', product)"
      >
        <Star class="h-5 w-5" />
      </button>
    </div>
    <div class="flex flex-1 flex-col pt-4">
      <p class="mb-2 text-xs font-semibold uppercase tracking-wide text-brand-600 dark:text-brand-100">{{ product.category }}</p>
      <h3 class="line-clamp-2 min-h-11 text-sm font-semibold leading-5 text-slate-950 dark:text-white">{{ product.title }}</h3>
      <div class="mt-3">
        <RatingStars :rating="product.rating.rate" :count="product.rating.count" compact />
      </div>
      <div class="mt-auto flex items-center justify-between gap-3 pt-5">
        <span class="text-lg font-bold text-slate-950 dark:text-white">${{ product.price.toFixed(2) }}</span>
        <el-button type="primary" :icon="ShoppingCart" @click.stop="addCart">Add</el-button>
      </div>
    </div>
  </article>
</template>
