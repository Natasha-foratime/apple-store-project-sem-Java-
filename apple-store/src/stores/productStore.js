import { defineStore } from 'pinia'
import {
  getProducts,
  getProductsByCategory,
} from '../services/productService'

export const useProductStore = defineStore('products', {
  state: () => ({
    products: [],
    allProducts: [],
    isLoading: false,
    error: null,
  }),

  actions: {
    async fetchProducts() {
      this.isLoading = true
      this.error = null

      try {
        const products = await getProducts()

        this.allProducts = products
        this.products = products
      } catch (error) {
        console.error('Ошибка загрузки товаров:', error)
        this.error = 'Не удалось загрузить товары.'
      } finally {
        this.isLoading = false
      }
    },

    async fetchProductsByCategory(categoryId) {
      this.isLoading = true
      this.error = null

      try {
        this.products = await getProductsByCategory(categoryId)
      } catch (error) {
        console.error('Ошибка загрузки товаров категории:', error)
        this.error = 'Не удалось загрузить товары категории.'
      } finally {
        this.isLoading = false
      }
    },
  },
})