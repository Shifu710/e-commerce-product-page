<script setup lang="ts">
const orders = [
  { id: 'MM-2048', date: 'May 12, 2026', status: 'Delivered', total: '$184.35' },
  { id: 'MM-1986', date: 'Apr 28, 2026', status: 'Processing', total: '$72.10' },
  { id: 'MM-1901', date: 'Apr 8, 2026', status: 'Delivered', total: '$319.40' },
]
</script>

<template>
  <section class="space-y-6">
    <div>
      <p class="text-sm font-semibold uppercase tracking-wide text-brand-600 dark:text-brand-100">Account</p>
      <h1 class="mt-2 text-3xl font-bold tracking-tight text-slate-950 dark:text-white">Profile</h1>
    </div>

    <div class="grid gap-6 lg:grid-cols-[340px_minmax(0,1fr)]">
      <aside class="rounded-xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div class="grid h-24 w-24 place-items-center rounded-full bg-brand-600 text-3xl font-bold text-white">JC</div>
        <h2 class="mt-5 text-xl font-bold text-slate-950 dark:text-white">Jamie Carter</h2>
        <p class="mt-1 text-sm text-slate-500 dark:text-slate-400">customer@meridianmarket.demo</p>
        <div class="mt-6 space-y-3 text-sm">
          <div class="flex justify-between">
            <span class="text-slate-500 dark:text-slate-400">Member tier</span>
            <span class="font-semibold text-slate-950 dark:text-white">Studio Plus</span>
          </div>
          <div class="flex justify-between">
            <span class="text-slate-500 dark:text-slate-400">Saved address</span>
            <span class="font-semibold text-slate-950 dark:text-white">Singapore</span>
          </div>
        </div>
      </aside>

      <section class="rounded-xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <h2 class="text-xl font-bold text-slate-950 dark:text-white">Recent orders</h2>
        <div class="mt-5 overflow-hidden rounded-lg border border-slate-200 dark:border-slate-800">
          <div class="grid grid-cols-4 bg-slate-50 px-4 py-3 text-sm font-semibold text-slate-600 dark:bg-slate-950 dark:text-slate-300">
            <span>Order</span>
            <span>Date</span>
            <span>Status</span>
            <span class="text-right">Total</span>
          </div>
          <div v-for="order in orders" :key="order.id" class="grid grid-cols-4 border-t border-slate-200 px-4 py-4 text-sm dark:border-slate-800">
            <span class="font-semibold text-slate-950 dark:text-white">{{ order.id }}</span>
            <span class="text-slate-500 dark:text-slate-400">{{ order.date }}</span>
            <span class="text-slate-500 dark:text-slate-400">{{ order.status }}</span>
            <span class="text-right font-semibold text-slate-950 dark:text-white">{{ order.total }}</span>
          </div>
        </div>
      </section>
    </div>
  </section>
</template>
