import { computed, ref } from 'vue'
import { getAllProducts, getCategories } from '../api/products'
import type { Product } from '../types'

export function useProducts() {
  const products = ref<Product[]>([])
  const categories = ref<string[]>([])
  const isLoading = ref(false)
  const error = ref('')

  const maxPrice = computed(() => Math.ceil(Math.max(...products.value.map((product) => product.price), 500)))

  async function loadProducts() {
    isLoading.value = true
    error.value = ''
    try {
      const [productData, categoryData] = await Promise.all([getAllProducts(), getCategories()])
      products.value = productData
      categories.value = categoryData
    } catch {
      error.value = 'We could not load products right now. Please try again.'
    } finally {
      isLoading.value = false
    }
  }

  return {
    products,
    categories,
    isLoading,
    error,
    maxPrice,
    loadProducts,
  }
}
