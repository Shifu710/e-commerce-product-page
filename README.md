# Meridian Market

A professional e-commerce product page web app built with Vue 3, TypeScript, Vite, Pinia, Vue Router, Element Plus, Vant UI, Tailwind CSS, Axios, VueUse, and ECharts.

The app uses the free [FakeStoreAPI](https://fakestoreapi.com) for product data and is designed as a polished front-end portfolio project.

## Features

- Responsive product listing page
- Real-time product search
- Category filters from the API
- Price range filtering
- Product sorting by price and rating
- Product detail pages with image gallery, options, reviews, and related products
- Cart with variant-aware item merging
- Wishlist with duplicate prevention
- Coupon support with `SAVE10`
- Persistent cart and wishlist using VueUse `useLocalStorage`
- ECharts product rating breakdown
- Element Plus desktop UI components
- Vant mobile bottom navigation
- Dark mode support
- Loading, error, and empty states
- Smooth route and list transitions
- Flying image animation when adding products to cart

## Tech Stack

- Vue 3 Composition API
- TypeScript
- Vite
- Pinia
- Vue Router 4
- Element Plus
- Vant UI
- Tailwind CSS
- Axios
- VueUse
- ECharts

## Getting Started

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

## Project Structure

```text
src/
  api/
    products.ts
  components/
    AppNavbar.vue
    MobileBottomNav.vue
    ProductCard.vue
    ProductGrid.vue
    ProductFilters.vue
    RatingStars.vue
    QuantityPicker.vue
    EmptyState.vue
    LoadingSkeleton.vue
  composables/
    useCart.ts
    useWishlist.ts
    useProducts.ts
  pages/
    HomePage.vue
    ProductDetailPage.vue
    CartPage.vue
    WishlistPage.vue
    ProfilePage.vue
  router/
    index.ts
  stores/
    cart.ts
    wishlist.ts
  types.ts
  App.vue
  main.ts
  style.css
```

## Routes

- `/` - Product listing and filters
- `/product/:id` - Product detail page
- `/cart` - Shopping cart and checkout summary
- `/wishlist` - Saved products
- `/profile` - Mock user profile and recent orders

## Deployment

This project is ready for Vercel.

Recommended settings:

```text
Framework Preset: Vite
Build Command: npm run build
Output Directory: dist
Install Command: npm install
```

The included `vercel.json` rewrites all routes to `index.html`, which allows Vue Router history mode routes to work after refresh.

## API

Product data is loaded from:

```text
https://fakestoreapi.com
```

The API service is located at `src/api/products.ts` and includes:

- `getAllProducts()`
- `getProductById(id)`
- `getCategories()`
- `getProductsByCategory(category)`

## Notes

The production build may show large chunk warnings because Element Plus and ECharts are sizable libraries. The app already separates major dependencies into manual chunks in `vite.config.ts`.
