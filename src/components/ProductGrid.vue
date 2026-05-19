<script setup lang="ts">
import type { Product } from '../types'
import ProductCard from './ProductCard.vue'

defineProps<{
  products: Product[]
  wishlistIds: number[]
}>()

defineEmits<{
  addCart: [product: Product]
  addWishlist: [product: Product]
}>()
</script>

<template>
  <TransitionGroup name="list" tag="div" class="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
    <ProductCard
      v-for="product in products"
      :key="product.id"
      :product="product"
      :is-wishlisted="wishlistIds.includes(product.id)"
      @add-cart="$emit('addCart', $event)"
      @add-wishlist="$emit('addWishlist', $event)"
    />
  </TransitionGroup>
</template>
