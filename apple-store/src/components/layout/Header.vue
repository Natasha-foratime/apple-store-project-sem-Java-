
<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useCartStore } from '../../stores/cartStore'

const router = useRouter()
const cartStore = useCartStore()

const menuOpen = ref(false)
const searchQuery = ref('')

const closeMenu = () => {
  menuOpen.value = false
}

const searchProducts = () => {
  router.push({
    path: '/catalog',
    query: searchQuery.value.trim()
      ? { search: searchQuery.value.trim() }
      : {},
  })
  closeMenu()
}
</script>

<template>
  <header class="header">
    <div class="header__container">
      <router-link to="/" class="logo" @click="closeMenu">
        <span class="logo__symbol">7</span>
        <span class="logo__text">cyber</span>
      </router-link>

      <div class="header__search">
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <circle cx="11" cy="11" r="8" />
          <path d="m21 21-4.35-4.35" />
        </svg>

        <input
          v-model="searchQuery"
          type="text"
          placeholder="Поиск товаров..."
          @keydown.enter="searchProducts"
        />
      </div>

      <nav class="header__actions">
        <router-link
          to="/favorites"
          class="header__icon"
          aria-label="Избранное"
        >
          <svg
            width="25"
            height="25"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="1.8"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <path
              d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78Z"
            />
          </svg>
        </router-link>

        <router-link
          to="/cart"
          class="header__icon"
          :aria-label="`Корзина, товаров: ${cartStore.totalItems}`"
        >
          <svg
            width="25"
            height="25"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="1.8"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <path d="M3 3h2l2.4 12.4a2 2 0 0 0 2 1.6h9.7a2 2 0 0 0 2-1.6L23 7H6" />
            <circle cx="10" cy="21" r="1" />
            <circle cx="19" cy="21" r="1" />
          </svg>

          <span
            v-if="cartStore.totalItems > 0"
            class="header__cart-count"
          >
            {{ cartStore.totalItems > 99 ? '99+' : cartStore.totalItems }}
          </span>
        </router-link>
      </nav>

      <button
        class="header__menu-button"
        type="button"
        aria-label="Открыть меню"
        :aria-expanded="menuOpen"
        @click="menuOpen = !menuOpen"
      >
        <span></span>
        <span></span>
        <span></span>
      </button>
    </div>

    <nav v-if="menuOpen" class="mobile-menu">
      <router-link to="/catalog" @click="closeMenu">
        Каталог
      </router-link>

      <router-link to="/favorites" @click="closeMenu">
        Избранное
      </router-link>

      <router-link to="/cart" @click="closeMenu">
        Корзина
        <span
          v-if="cartStore.totalItems > 0"
          class="mobile-menu__count"
        >
          ({{ cartStore.totalItems }})
        </span>
      </router-link>
    </nav>
  </header>
</template>

<style scoped>
.header {
  position: relative;
  z-index: 10;
  width: 100%;
  background: #fff;
  border-bottom: 1px solid #e5e5e5;
}

.header__container {
  max-width: 1280px;
  min-height: 76px;
  margin: 0 auto;
  padding: 0 32px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 32px;
}

.logo {
  display: inline-flex;
  align-items: center;
  gap: 3px;
  color: #111;
  text-decoration: none;
  flex-shrink: 0;
}

.logo__symbol {
  font-size: 30px;
  font-weight: 900;
  line-height: 1;
}

.logo__text {
  font-size: 25px;
  font-weight: 800;
  letter-spacing: -1.5px;
}

.header__search {
  width: 100%;
  max-width: 480px;
  height: 42px;
  padding: 0 14px;
  display: flex;
  align-items: center;
  gap: 10px;
  color: #777;
  background: #f5f5f5;
  border: 1px solid #e8e8e8;
  border-radius: 8px;
}

.header__search input {
  width: 100%;
  height: 100%;
  border: none;
  outline: none;
  background: transparent;
  color: #171717;
  font: inherit;
  font-size: 14px;
}

.header__actions {
  display: flex;
  align-items: center;
  gap: 24px;
}

.header__icon {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #171717;
  text-decoration: none;
  transition: opacity 0.2s ease;
}

.header__icon:hover {
  opacity: 0.6;
}

.header__cart-count {
  position: absolute;
  top: -9px;
  right: -11px;
  min-width: 18px;
  height: 18px;
  padding: 0 5px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #171717;
  color: #fff;
  border: 2px solid #fff;
  border-radius: 999px;
  font-size: 10px;
  font-weight: 700;
  line-height: 1;
}

.header__menu-button {
  display: none;
  width: 36px;
  height: 36px;
  padding: 7px;
  flex-direction: column;
  justify-content: center;
  gap: 5px;
  background: transparent;
  border: none;
  cursor: pointer;
}

.header__menu-button span {
  width: 100%;
  height: 2px;
  background: #171717;
  border-radius: 2px;
}

.mobile-menu {
  display: none;
}

.mobile-menu__count {
  margin-left: 5px;
  color: #777;
  font-size: 13px;
}

@media (max-width: 768px) {
  .header__container {
    min-height: 64px;
    padding: 0 20px;
  }

  .header__search,
  .header__actions {
    display: none;
  }

  .header__menu-button {
    display: flex;
  }

  .mobile-menu {
    display: flex;
    flex-direction: column;
    gap: 0;
    padding: 8px 20px 16px;
    background: #fff;
    border-top: 1px solid #eee;
  }

  .mobile-menu a {
    padding: 13px 0;
    color: #171717;
    text-decoration: none;
    font-size: 15px;
    border-bottom: 1px solid #f0f0f0;
  }

  .mobile-menu a:last-child {
    border-bottom: none;
  }
}
</style>
