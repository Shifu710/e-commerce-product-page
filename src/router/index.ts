import { createRouter, createWebHistory } from 'vue-router'
import HomePage from '../pages/HomePage.vue'
import ProductDetailPage from '../pages/ProductDetailPage.vue'
import CartPage from '../pages/CartPage.vue'
import WishlistPage from '../pages/WishlistPage.vue'
import ProfilePage from '../pages/ProfilePage.vue'

export const router = createRouter({
  history: createWebHistory(),
  scrollBehavior: (to) => {
    if (to.hash) return { el: to.hash, behavior: 'smooth', top: 80 }
    return { top: 0, behavior: 'smooth' }
  },
  routes: [
    { path: '/', name: 'home', component: HomePage },
    { path: '/product/:id', name: 'product-detail', component: ProductDetailPage },
    { path: '/cart', name: 'cart', component: CartPage },
    { path: '/wishlist', name: 'wishlist', component: WishlistPage },
    { path: '/profile', name: 'profile', component: ProfilePage },
  ],
})
