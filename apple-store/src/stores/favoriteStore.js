import { defineStore } from 'pinia'

const STORAGE_KEY = 'apple-store-favorites'

export const useFavoriteStore = defineStore('favorites', {
  state: () => ({
    favoriteIds: JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]'),
  }),

  getters: {
    isFavorite: (state) => (productId) => {
      return state.favoriteIds.includes(productId)
    },
  },

  actions: {
    saveFavorites() {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(this.favoriteIds)
      )
    },

    toggleFavorite(productId) {
      if (this.isFavorite(productId)) {
        this.favoriteIds = this.favoriteIds.filter(
          (id) => id !== productId
        )
      } else {
        this.favoriteIds.push(productId)
      }

      this.saveFavorites()
    },

    removeFavorite(productId) {
      this.favoriteIds = this.favoriteIds.filter(
        (id) => id !== productId
      )

      this.saveFavorites()
    },
  },
})