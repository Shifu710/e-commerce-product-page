import { ElNotification } from 'element-plus'
import { useWishlistStore } from '../stores/wishlist'
import type { Product } from '../types'

export function useWishlist() {
  const wishlist = useWishlistStore()

  function addToWishlist(product: Product) {
    const added = wishlist.addProduct(product)
    ElNotification({
      type: added ? 'success' : 'info',
      title: added ? 'Saved to wishlist' : 'Already saved',
      message: added ? `${product.title} was added to your wishlist.` : 'This item is already in your wishlist.',
      duration: 2200,
    })
  }

  function removeFromWishlist(productId: number) {
    wishlist.removeProduct(productId)
    ElNotification.success({
      title: 'Removed from wishlist',
      message: 'The item was removed from your wishlist.',
      duration: 1800,
    })
  }

  return {
    wishlist,
    addToWishlist,
    removeFromWishlist,
  }
}
