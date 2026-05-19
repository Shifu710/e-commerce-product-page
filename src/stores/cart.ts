import { computed } from 'vue'
import { defineStore } from 'pinia'
import { useLocalStorage } from '@vueuse/core'
import type { CartItem, Product } from '../types'

export const useCartStore = defineStore('cart', () => {
  const items = useLocalStorage<CartItem[]>('meridian-cart', [])
  const couponCode = useLocalStorage('meridian-coupon', '')

  const subtotal = computed(() =>
    items.value.reduce((sum, item) => sum + item.product.price * item.quantity, 0),
  )
  const discount = computed(() => (couponCode.value.toUpperCase() === 'SAVE10' ? subtotal.value * 0.1 : 0))
  const total = computed(() => Math.max(subtotal.value - discount.value, 0))
  const count = computed(() => items.value.reduce((sum, item) => sum + item.quantity, 0))

  function addItem(product: Product, quantity = 1, selectedColor = 'Graphite', selectedSize = 'M') {
    const existing = items.value.find(
      (item) =>
        item.product.id === product.id &&
        item.selectedColor === selectedColor &&
        item.selectedSize === selectedSize,
    )

    if (existing) {
      existing.quantity += quantity
      return
    }

    items.value.push({
      product,
      quantity,
      selectedColor,
      selectedSize,
    })
  }

  function removeItem(productId: number, selectedColor: string, selectedSize: string) {
    items.value = items.value.filter(
      (item) =>
        !(
          item.product.id === productId &&
          item.selectedColor === selectedColor &&
          item.selectedSize === selectedSize
        ),
    )
  }

  function increaseQuantity(productId: number, selectedColor: string, selectedSize: string) {
    const item = findItem(productId, selectedColor, selectedSize)
    if (item) item.quantity += 1
  }

  function decreaseQuantity(productId: number, selectedColor: string, selectedSize: string) {
    const item = findItem(productId, selectedColor, selectedSize)
    if (item) item.quantity = Math.max(1, item.quantity - 1)
  }

  function clearCart() {
    items.value = []
    couponCode.value = ''
  }

  function applyCoupon(code: string) {
    couponCode.value = code.trim().toUpperCase()
    return couponCode.value === 'SAVE10'
  }

  function findItem(productId: number, selectedColor: string, selectedSize: string) {
    return items.value.find(
      (item) =>
        item.product.id === productId &&
        item.selectedColor === selectedColor &&
        item.selectedSize === selectedSize,
    )
  }

  return {
    items,
    couponCode,
    subtotal,
    discount,
    total,
    count,
    addItem,
    removeItem,
    increaseQuantity,
    decreaseQuantity,
    clearCart,
    applyCoupon,
  }
})
