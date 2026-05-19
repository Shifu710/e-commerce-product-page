<script setup lang="ts">
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useCartStore } from '../stores/cart'
import { useWishlistStore } from '../stores/wishlist'

const route = useRoute()
const router = useRouter()
const cart = useCartStore()
const wishlist = useWishlistStore()

const active = computed({
  get: () => {
    if (route.path.startsWith('/cart')) return '/cart'
    if (route.path.startsWith('/wishlist')) return '/wishlist'
    if (route.path.startsWith('/profile')) return '/profile'
    return '/'
  },
  set: (value: string) => {
    if (value === '/categories') {
      router.push({ path: '/', hash: '#categories' })
      return
    }
    router.push(value)
  },
})
</script>

<template>
  <van-tabbar v-model="active" class="md:!hidden" safe-area-inset-bottom>
    <van-tabbar-item name="/" icon="home-o">Home</van-tabbar-item>
    <van-tabbar-item name="/categories" icon="apps-o">Categories</van-tabbar-item>
    <van-tabbar-item data-cart-anchor name="/cart" icon="cart-o" :badge="cart.count || undefined">Cart</van-tabbar-item>
    <van-tabbar-item name="/wishlist" icon="like-o" :badge="wishlist.count || undefined">Wishlist</van-tabbar-item>
  </van-tabbar>
</template>
