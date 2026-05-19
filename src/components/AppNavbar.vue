<script setup lang="ts">
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { Moon, Search, ShoppingBag, ShoppingCart, Star, Sunny, User } from '@element-plus/icons-vue'
import { useCartStore } from '../stores/cart'
import { useWishlistStore } from '../stores/wishlist'

defineProps<{
  isDark: boolean
}>()

defineEmits<{
  toggleDark: []
}>()

const router = useRouter()
const route = useRoute()
const cart = useCartStore()
const wishlist = useWishlistStore()

const search = computed({
  get: () => String(route.query.q ?? ''),
  set: (value: string) => {
    router.replace({ path: '/', query: value ? { ...route.query, q: value } : { ...route.query, q: undefined } })
  },
})
</script>

<template>
  <header class="sticky top-0 z-40 border-b border-slate-200/80 bg-white/90 backdrop-blur dark:border-slate-800 dark:bg-slate-950/90">
    <div class="mx-auto flex h-16 max-w-7xl items-center gap-4 px-4 sm:px-6 lg:px-8">
      <RouterLink to="/" class="flex shrink-0 items-center gap-3">
        <span class="grid h-10 w-10 place-items-center rounded-xl bg-slate-950 text-white dark:bg-white dark:text-slate-950">
          <ShoppingBag class="h-5 w-5" />
        </span>
        <span class="hidden text-base font-bold tracking-tight text-slate-950 dark:text-white sm:inline">Meridian Market</span>
      </RouterLink>

      <div class="min-w-0 flex-1">
        <el-input
          v-model="search"
          size="large"
          clearable
          :prefix-icon="Search"
          placeholder="Search products"
          class="max-w-2xl"
        />
      </div>

      <nav class="hidden items-center gap-2 md:flex">
        <RouterLink to="/wishlist">
          <el-badge :value="wishlist.count" :hidden="wishlist.count === 0">
            <el-button :icon="Star" circle aria-label="Wishlist" />
          </el-badge>
        </RouterLink>
        <RouterLink to="/cart">
          <el-badge :value="cart.count" :hidden="cart.count === 0">
            <el-button data-cart-anchor :icon="ShoppingCart" circle aria-label="Cart" />
          </el-badge>
        </RouterLink>
        <RouterLink to="/profile">
          <el-button :icon="User" circle aria-label="Profile" />
        </RouterLink>
        <el-button :icon="isDark ? Sunny : Moon" circle aria-label="Toggle dark mode" @click="$emit('toggleDark')" />
      </nav>
    </div>
  </header>
</template>
