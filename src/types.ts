export interface ProductRating {
  rate: number
  count: number
}

export interface Product {
  id: number
  title: string
  price: number
  description: string
  category: string
  image: string
  rating: ProductRating
}

export interface ProductVariant {
  selectedColor: string
  selectedSize: string
}

export interface CartItem extends ProductVariant {
  product: Product
  quantity: number
}

export interface WishlistItem {
  product: Product
}

export interface Review {
  id: number
  customerName: string
  rating: number
  date: string
  comment: string
}
