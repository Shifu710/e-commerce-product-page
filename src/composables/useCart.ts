import { ElNotification } from 'element-plus'
import { useCartStore } from '../stores/cart'
import type { Product } from '../types'

export function useCart() {
  const cart = useCartStore()

  function addToCart(product: Product, quantity = 1, selectedColor = 'Graphite', selectedSize = 'M') {
    cart.addItem(product, quantity, selectedColor, selectedSize)
    ElNotification.success({
      title: 'Added to cart',
      message: `${product.title} is ready for checkout.`,
      duration: 2200,
    })
  }

  return {
    cart,
    addToCart,
  }
}
