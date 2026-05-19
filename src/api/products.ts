import axios from 'axios'
import type { Product } from '../types'

const api = axios.create({
  baseURL: 'https://fakestoreapi.com',
  timeout: 10000,
})

export async function getAllProducts(): Promise<Product[]> {
  const { data } = await api.get<Product[]>('/products')
  return data
}

export async function getProductById(id: string | number): Promise<Product> {
  const { data } = await api.get<Product>(`/products/${id}`)
  return data
}

export async function getCategories(): Promise<string[]> {
  const { data } = await api.get<string[]>('/products/categories')
  return data
}

export async function getProductsByCategory(category: string): Promise<Product[]> {
  const { data } = await api.get<Product[]>(`/products/category/${encodeURIComponent(category)}`)
  return data
}
