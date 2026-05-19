<script setup lang="ts">
import { useRouter } from 'vue-router'
import { Delete, ShoppingCart } from '@element-plus/icons-vue'
import EmptyState from '../components/EmptyState.vue'
import RatingStars from '../components/RatingStars.vue'
import { useCart } from '../composables/useCart'
import { useWishlist } from '../composables/useWishlist'

const router = useRouter()
const { addToCart } = useCart()
const { wishlist, removeFromWishlist } = useWishlist()
</script>

<template>
  <section class="space-y-6">
    <div>
      <p class="text-sm font-semibold uppercase tracking-wide text-brand-600 dark:text-brand-100">Saved picks</p>
      <h1 class="mt-2 text-3xl font-bold tracking-tight text-slate-950 dark:text-white">Wishlist</h1>
    </div>

    <EmptyState
      v-if="wishlist.items.length === 0"
      title="Your wishlist is empty"
      message="Save products you want to compare or revisit before checkout."
      action-label="Browse Products"
      @action="router.push('/')"
    />

    <TransitionGroup v-else name="list" tag="div" class="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      <article
        v-for="item in wishlist.items"
        :key="item.product.id"
        class="flex h-full flex-col rounded-xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900"
      >
        <button class="grid aspect-[4/3] place-items-center rounded-lg bg-slate-50 p-5 dark:bg-slate-950" @click="router.push(`/product/${item.product.id}`)">
          <img :src="item.product.image" :alt="item.product.title" class="max-h-full max-w-full object-contain" />
        </button>
        <div class="flex flex-1 flex-col pt-4">
          <h2 class="line-clamp-2 min-h-11 font-semibold text-slate-950 dark:text-white">{{ item.product.title }}</h2>
          <div class="mt-3">
            <RatingStars :rating="item.product.rating.rate" compact />
          </div>
          <div class="mt-auto pt-5">
            <p class="mb-4 text-lg font-bold text-slate-950 dark:text-white">${{ item.product.price.toFixed(2) }}</p>
            <div class="grid grid-cols-2 gap-2">
              <el-button type="primary" :icon="ShoppingCart" @click="addToCart(item.product)">Cart</el-button>
              <el-button type="danger" plain :icon="Delete" @click="removeFromWishlist(item.product.id)">Remove</el-button>
            </div>
          </div>
        </div>
      </article>
    </TransitionGroup>
  </section>
</template>
