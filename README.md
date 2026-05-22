# Meridian Market

A responsive e-commerce storefront built with Vue 3 and TypeScript. The app uses FakeStoreAPI for product data and demonstrates product browsing, filtering, detail pages, cart state, wishlist state, and mobile-friendly navigation.

## Highlights

- Product listing with API-backed category filters
- Real-time search, price filtering, and sorting by price or rating
- Product detail pages with image gallery, options, reviews, and related products
- Cart with variant-aware item merging and coupon support
- Wishlist with duplicate prevention
- Persistent cart and wishlist data with VueUse localStorage
- Element Plus desktop UI and Vant mobile bottom navigation
- Loading, error, and empty states
- Vercel SPA rewrite configuration for direct route refresh support

## Tech Stack

- Vue 3
- TypeScript
- Vite
- Pinia
- Vue Router
- Axios
- Element Plus
- Vant UI
- Tailwind CSS
- VueUse
- ECharts

## Getting Started

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

## Deployment

Recommended Vercel settings:

```text
Framework Preset: Vite
Build Command: npm run build
Output Directory: dist
Install Command: npm install
```

The included `vercel.json` rewrites all routes to `index.html`, which keeps Vue Router history routes working after refresh.

## API

Product data is loaded from:

```text
https://fakestoreapi.com
```

The API service is located at `src/api/products.ts`.
