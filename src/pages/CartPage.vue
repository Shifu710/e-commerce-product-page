<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessageBox, ElNotification } from 'element-plus'
import { Delete, ShoppingBag } from '@element-plus/icons-vue'
import EmptyState from '../components/EmptyState.vue'
import { useCartStore } from '../stores/cart'

const cart = useCartStore()
const router = useRouter()
const couponInput = ref(cart.couponCode)

function money(value: number) {
  return `$${value.toFixed(2)}`
}

function applyCoupon() {
  const valid = cart.applyCoupon(couponInput.value)
  ElNotification({
    type: valid ? 'success' : 'warning',
    title: valid ? 'Coupon applied' : 'Invalid coupon',
    message: valid ? 'SAVE10 trimmed 10% from your order.' : 'Try SAVE10 for 10% off.',
    duration: 2200,
  })
}

function removeItem(productId: number, color: string, size: string) {
  cart.removeItem(productId, color, size)
  ElNotification.success({
    title: 'Removed from cart',
    message: 'The item was removed from your cart.',
    duration: 1800,
  })
}

async function placeOrder() {
  await ElMessageBox.alert('Your order has been placed successfully.', 'Order placed', {
    confirmButtonText: 'Done',
    type: 'success',
  })
  cart.clearCart()
  couponInput.value = ''
}
</script>

<template>
  <section class="space-y-6">
    <div>
      <p class="text-sm font-semibold uppercase tracking-wide text-brand-600 dark:text-brand-100">Checkout</p>
      <h1 class="mt-2 text-3xl font-bold tracking-tight text-slate-950 dark:text-white">Shopping cart</h1>
    </div>

    <EmptyState
      v-if="cart.items.length === 0"
      title="Your cart is empty"
      message="Add a few polished essentials and come back when you are ready to check out."
      action-label="Go Shopping"
      @action="router.push('/')"
    />

    <div v-else class="grid gap-6 lg:grid-cols-[minmax(0,1fr)_360px]">
      <TransitionGroup name="list" tag="div" class="space-y-4">
        <article
          v-for="item in cart.items"
          :key="`${item.product.id}-${item.selectedColor}-${item.selectedSize}`"
          class="grid gap-4 rounded-xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:grid-cols-[112px_minmax(0,1fr)_auto]"
        >
          <div class="grid h-28 w-full place-items-center rounded-lg bg-slate-50 p-4 dark:bg-slate-950 sm:w-28">
            <img :src="item.product.image" :alt="item.product.title" class="max-h-full max-w-full object-contain" />
          </div>
          <div class="min-w-0">
            <h2 class="line-clamp-2 font-semibold text-slate-950 dark:text-white">{{ item.product.title }}</h2>
            <p class="mt-2 text-sm text-slate-500 dark:text-slate-400">
              {{ item.selectedColor }} / {{ item.selectedSize }}
            </p>
            <div class="mt-4 inline-flex items-center overflow-hidden rounded-lg border border-slate-200 dark:border-slate-700">
              <button class="px-3 py-2 text-slate-600 disabled:opacity-40 dark:text-slate-300" :disabled="item.quantity <= 1" @click="cart.decreaseQuantity(item.product.id, item.selectedColor, item.selectedSize)">-</button>
              <span class="min-w-10 px-3 text-center text-sm font-semibold">{{ item.quantity }}</span>
              <button class="px-3 py-2 text-slate-600 dark:text-slate-300" @click="cart.increaseQuantity(item.product.id, item.selectedColor, item.selectedSize)">+</button>
            </div>
          </div>
          <div class="flex items-end justify-between gap-4 sm:flex-col sm:items-end">
            <div class="text-right">
              <p class="text-sm text-slate-500 dark:text-slate-400">{{ money(item.product.price) }} each</p>
              <p class="mt-1 text-lg font-bold text-slate-950 dark:text-white">{{ money(item.product.price * item.quantity) }}</p>
            </div>
            <el-button
              type="danger"
              plain
              :icon="Delete"
              @click="removeItem(item.product.id, item.selectedColor, item.selectedSize)"
            >
              Remove
            </el-button>
          </div>
        </article>
      </TransitionGroup>

      <aside class="h-fit rounded-xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <h2 class="text-lg font-bold text-slate-950 dark:text-white">Order summary</h2>
        <div class="mt-5 space-y-3 text-sm">
          <div class="flex justify-between text-slate-600 dark:text-slate-300">
            <span>Subtotal</span>
            <span>{{ money(cart.subtotal) }}</span>
          </div>
          <div class="flex justify-between text-slate-600 dark:text-slate-300">
            <span>Discount</span>
            <span>-{{ money(cart.discount) }}</span>
          </div>
          <div class="border-t border-slate-200 pt-3 dark:border-slate-800">
            <div class="flex justify-between text-lg font-bold text-slate-950 dark:text-white">
              <span>Total</span>
              <span>{{ money(cart.total) }}</span>
            </div>
          </div>
        </div>
        <div class="mt-5 flex gap-2">
          <el-input v-model="couponInput" placeholder="Coupon code" size="large" />
          <el-button size="large" @click="applyCoupon">Apply</el-button>
        </div>
        <el-button class="mt-5 w-full" type="primary" size="large" :icon="ShoppingBag" @click="placeOrder">
          Place Order
        </el-button>
      </aside>
    </div>
  </section>
</template>
