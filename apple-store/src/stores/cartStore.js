import { defineStore } from 'pinia'

const STORAGE_KEY = 'apple-store-cart'

const loadCart = () => {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]')
  } catch {
    return []
  }
}

export const useCartStore = defineStore('cart', {
  state: () => ({
    items: loadCart(),
  }),

  getters: {
    totalItems: (state) => {
      return state.items.reduce((total, item) => total + item.quantity, 0)
    },

    isInCart: (state) => (productId) => {
      return state.items.some((item) => item.productId === productId)
    },
  },

  actions: {
    saveCart() {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.items))
    },

    addToCart(productId) {
      const existingItem = this.items.find(
        (item) => item.productId === productId
      )

      if (existingItem) {
        existingItem.quantity += 1
      } else {
        this.items.push({
          productId,
          quantity: 1,
        })
      }

      this.saveCart()
    },

    removeFromCart(productId) {
      this.items = this.items.filter(
        (item) => item.productId !== productId
      )

      this.saveCart()
    },

    updateQuantity(productId, quantity) {
      const item = this.items.find(
        (item) => item.productId === productId
      )

      if (!item) return

      if (quantity <= 0) {
        this.removeFromCart(productId)
        return
      }

      item.quantity = quantity
      this.saveCart()
    },

    clearCart() {
      this.items = []
      this.saveCart()
    },
  },
})