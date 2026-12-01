import { defineStore } from 'pinia'
import { getCategories } from '../services/categoryService'

export const useCategoryStore = defineStore('categories', {
  state: () => ({
    categories: [],
    isLoading: false,
    error: null,
  }),

  actions: {
    async fetchCategories() {
      this.isLoading = true
      this.error = null

      try {
        const response = await getCategories()

        console.log('Ответ сервера в categoryStore:', response)
        console.log('Массив категорий:', response.value)

       this.categories = response

        console.log('Категории в Pinia:', this.categories)
      } catch (error) {
        console.error('Ошибка загрузки категорий:', error)
        this.error = 'Не удалось загрузить категории.'
      } finally {
        this.isLoading = false
      }
    },
  },
})