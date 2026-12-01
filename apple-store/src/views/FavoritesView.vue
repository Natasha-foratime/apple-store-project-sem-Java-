
<script setup>
import { computed, onMounted } from 'vue'
import { useFavoriteStore } from '../stores/favoriteStore'
import { useProductStore } from '../stores/productStore'
import ProductCard from '../components/product/ProductCard.vue'

const favoriteStore = useFavoriteStore()
const productStore = useProductStore()

const favoriteProducts = computed(() => {
  return productStore.allProducts.filter((product) =>
    favoriteStore.favoriteIds.includes(product.id)
  )
})

onMounted(async () => {
  if (productStore.allProducts.length === 0) {
    await productStore.fetchProducts()
  }
})
</script>

<template>
  <main class="favorites">
    <header class="favorites__header">
      <h1>Избранное</h1>
      <p>Ваши любимые товары Apple в одном месте</p>
    </header>

    <section class="favorites__content">
      <div class="favorites__heading">
        <h2>Сохранённые товары</h2>
        <span>{{ favoriteProducts.length }} товаров</span>
      </div>

      <p v-if="productStore.isLoading" class="favorites__message">
        Загружаем избранное...
      </p>

      <p v-else-if="productStore.error" class="favorites__message favorites__message--error">
        {{ productStore.error }}
      </p>

      <div v-else-if="favoriteProducts.length === 0" class="favorites__empty">
        <div class="favorites__empty-icon">♡</div>
        <h3>Пока ничего нет</h3>
        <p>Добавляйте понравившиеся товары в избранное, нажимая на сердце.</p>
        <router-link to="/catalog" class="favorites__catalog-button">
          Перейти в каталог
        </router-link>
      </div>

      <div v-else class="favorites__grid">
        <ProductCard
          v-for="product in favoriteProducts"
          :key="product.id"
          :product="product"
        />
      </div>
    </section>
  </main>
</template>

<style scoped>
.favorites {
  width: 100%;
  max-width: 1280px;
  margin: 0 auto;
  padding: 40px 24px 60px;
}

.favorites__header {
  margin-bottom: 36px;
}

.favorites__header h1 {
  margin: 0 0 10px;
  color: #171717;
  font-size: 32px;
  font-weight: 700;
  letter-spacing: -0.7px;
}

.favorites__header p {
  margin: 0;
  color: #888888;
  font-size: 15px;
}

.favorites__heading {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  margin-bottom: 22px;
}

.favorites__heading h2 {
  margin: 0;
  color: #171717;
  font-size: 21px;
  font-weight: 600;
}

.favorites__heading span {
  color: #888888;
  font-size: 13px;
}

.favorites__grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 24px;
}

.favorites__empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 330px;
  padding: 40px 20px;
  text-align: center;
  background: #fafafa;
  border-radius: 20px;
}

.favorites__empty-icon {
  color: #171717;
  font-size: 64px;
  line-height: 1;
}

.favorites__empty h3 {
  margin: 20px 0 8px;
  color: #171717;
  font-size: 21px;
}

.favorites__empty p {
  max-width: 360px;
  margin: 0 0 22px;
  color: #888888;
  font-size: 14px;
  line-height: 1.6;
}

.favorites__catalog-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 44px;
  padding: 0 24px;
  color: #ffffff;
  background: #171717;
  border-radius: 10px;
  font-size: 14px;
  font-weight: 600;
  text-decoration: none;
}

.favorites__catalog-button:hover {
  background: #333333;
}

.favorites__message {
  color: #777777;
  font-size: 14px;
}

.favorites__message--error {
  color: #d93025;
}

@media (max-width: 1050px) {
  .favorites__grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

@media (max-width: 750px) {
  .favorites {
    padding: 28px 20px 40px;
  }

  .favorites__grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 16px;
  }
}

@media (max-width: 480px) {
  .favorites {
    padding: 24px 14px 32px;
  }

  .favorites__header h1 {
    font-size: 26px;
  }

  .favorites__grid {
    grid-template-columns: 1fr;
  }
}
</style>
