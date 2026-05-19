import { computed } from 'vue'
import { defineStore } from 'pinia'
import { useLocalStorage } from '@vueuse/core'
import type { Product, WishlistItem } from '../types'

export const useWishlistStore = defineStore('wishlist', () => {
  const items = useLocalStorage<WishlistItem[]>('meridian-wishlist', [])
  const count = computed(() => items.value.length)

  function addProduct(product: Product) {
    if (!hasProduct(product.id)) {
      items.value.push({ product })
      return true
    }
    return false
  }

  function removeProduct(productId: number) {
    items.value = items.value.filter((item) => item.product.id !== productId)
  }

  function hasProduct(productId: number) {
    return items.value.some((item) => item.product.id === productId)
  }

  return {
    items,
    count,
    addProduct,
    removeProduct,
    hasProduct,
  }
})
