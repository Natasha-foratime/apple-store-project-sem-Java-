
<script setup>
import { computed, onMounted } from 'vue'
import { RouterLink } from 'vue-router'
import { useProductStore } from '../stores/productStore'
import ProductCard from '../components/product/ProductCard.vue'

const productStore = useProductStore()

const products = computed(() => {
  return productStore.allProducts.length
    ? productStore.allProducts
    : productStore.products
})

// Популярные товары — сортировка по рейтингу
const popularProducts = computed(() => {
  return [...products.value]
    .sort((a, b) => Number(b.rating || 0) - Number(a.rating || 0))
    .slice(0, 4)
})

// Товары со скидкой
const discountedProducts = computed(() => {
  return products.value
    .filter((product) => {
      const oldPrice = Number(product.price)
      const newPrice = Number(product.discount_price)

      return newPrice > 0 && oldPrice > newPrice
    })
    .slice(0, 4)
})

onMounted(async () => {
  if (productStore.allProducts.length === 0) {
    await productStore.fetchProducts()
  }
})
</script>

<template>
  <main class="home">
    <section class="hero">
      <div class="hero__content">
        <span class="hero__label">7CYBER STORE</span>

        <h1>
          Технологии,
          <br />
          которые
          <br />
          вдохновляют
        </h1>

        <p>
          Открой для себя мир Apple. Выбирай любимую технику
          и находи лучшие предложения.
        </p>

        <RouterLink to="/catalog" class="hero__button">
          Перейти в каталог
          <span>→</span>
        </RouterLink>
      </div>

      <div class="hero__decoration">
        <div class="hero__circle hero__circle--large"></div>
        <div class="hero__circle hero__circle--small"></div>
        <span class="hero__brand">7</span>
        <span class="hero__decoration-text">
          TECHNOLOGY<br />FOR LIFE
        </span>
      </div>
    </section>

    <section class="home-section">
      <div class="section-heading">
        <div>
          <span class="section-heading__label">
            ВЫБОР ПОКУПАТЕЛЕЙ
          </span>
          <h2>Популярные товары</h2>
        </div>

        <RouterLink to="/catalog" class="section-heading__link">
          Все товары <span>→</span>
        </RouterLink>
      </div>

      <p v-if="productStore.isLoading" class="home__message">
        Загружаем товары...
      </p>

      <p v-else-if="productStore.error" class="home__error">
        {{ productStore.error }}
      </p>

      <div v-else-if="popularProducts.length" class="home-products">
        <ProductCard
          v-for="product in popularProducts"
          :key="product.id"
          :product="product"
        />
      </div>

      <p v-else class="home__message">
        Пока нет доступных товаров.
      </p>
    </section>

    <section class="home-section home-section--deals">
      <div class="section-heading">
        <div>
          <span class="section-heading__label">
            ВЫГОДНЫЕ ПОКУПКИ
          </span>
          <h2>Специальные предложения</h2>
        </div>

        <RouterLink to="/catalog" class="section-heading__link">
          В каталог <span>→</span>
        </RouterLink>
      </div>

      <div v-if="discountedProducts.length" class="home-products">
        <ProductCard
          v-for="product in discountedProducts"
          :key="product.id"
          :product="product"
        />
      </div>

      <div v-else class="deals-empty">
        <div class="deals-empty__icon">%</div>
        <div>
          <h3>Скоро здесь появятся скидки</h3>
          <p>
            Следи за специальными предложениями нашего магазина.
          </p>
        </div>
      </div>
    </section>

    <section class="catalog-banner">
      <div>
        <span>НЕ ЗНАЕШЬ, ЧТО ВЫБРАТЬ?</span>
        <h2>Найди свою технику в каталоге</h2>
        <p>
          Изучай ассортимент и выбирай то, что подходит именно тебе.
        </p>
      </div>

      <RouterLink to="/catalog" class="catalog-banner__button">
        Смотреть каталог →
      </RouterLink>
    </section>
  </main>
</template>

<style scoped>
.home {
  width: 100%;
  max-width: 1280px;
  margin: 0 auto;
  padding: 20px 24px 60px;
}

/* Главный баннер */

.hero {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: space-between;
  min-height: 300px;
  padding: 38px 40px;
  overflow: hidden;
  color: #ffffff;
  background: #171717;
  border-radius: 14px;
}

.hero__content {
  position: relative;
  z-index: 2;
  max-width: 460px;
}

.hero__label {
  display: inline-block;
  margin-bottom: 17px;
  color: #c5c5c5;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 2.5px;
}

.hero h1 {
  margin: 0 0 12px;
  font-size: clamp(34px, 4vw, 48px);
  font-weight: 700;
  line-height: 1.05;
  letter-spacing: -1.5px;
}

.hero__content p {
  max-width: 380px;
  margin: 0 0 20px;
  color: #bcbcbc;
  font-size: 12px;
  line-height: 1.6;
}

.hero__button {
  display: inline-flex;
  align-items: center;
  gap: 22px;
  padding: 12px 15px;
  color: #171717;
  background: #ffffff;
  border-radius: 7px;
  font-size: 12px;
  font-weight: 600;
  text-decoration: none;
  transition: background 0.2s ease;
}

.hero__button:hover {
  background: #e8e8e8;
}

.hero__button span {
  font-size: 18px;
}

.hero__decoration {
  position: absolute;
  top: 0;
  right: 0;
  width: 42%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
}

.hero__circle {
  position: absolute;
  border: 1px solid rgba(255, 255, 255, 0.12);
  border-radius: 50%;
}

.hero__circle--large {
  width: 280px;
  height: 280px;
}

.hero__circle--small {
  width: 210px;
  height: 210px;
}

.hero__brand {
  position: relative;
  z-index: 1;
  color: #ffffff;
  font-size: 180px;
  font-weight: 800;
  line-height: 1;
  opacity: 0.07;
}

.hero__decoration-text {
  position: absolute;
  right: 25px;
  bottom: 20px;
  color: #777777;
  font-size: 8px;
  line-height: 1.7;
  letter-spacing: 2px;
  text-align: right;
}

/* Секции */

.home-section {
  margin-top: 40px;
}

.section-heading {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 20px;
  margin-bottom: 18px;
}

.section-heading__label {
  display: block;
  margin-bottom: 7px;
  color: #999999;
  font-size: 8px;
  font-weight: 700;
  letter-spacing: 2px;
}

.section-heading h2 {
  margin: 0;
  color: #171717;
  font-size: 21px;
  font-weight: 700;
  letter-spacing: -0.5px;
}

.section-heading__link {
  display: inline-flex;
  align-items: center;
  gap: 9px;
  color: #555555;
  font-size: 11px;
  text-decoration: none;
  white-space: nowrap;
}

.section-heading__link:hover {
  color: #000000;
}

.section-heading__link span {
  font-size: 16px;
}

.home-products {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 16px;
}

.home__message,
.home__error {
  padding: 25px 0;
  color: #777777;
  font-size: 14px;
}

.home__error {
  color: #d93025;
}

/* Специальные предложения */

.home-section--deals {
  margin-top: 42px;
}

.deals-empty {
  display: flex;
  align-items: center;
  gap: 22px;
  min-height: 120px;
  padding: 25px;
  background: #f7f7f7;
  border-radius: 14px;
}

.deals-empty__icon {
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  width: 55px;
  height: 55px;
  color: #ffffff;
  background: #171717;
  border-radius: 12px;
  font-size: 28px;
  font-weight: 700;
}

.deals-empty h3 {
  margin: 0 0 8px;
  font-size: 16px;
}

.deals-empty p {
  margin: 0;
  color: #888888;
  font-size: 12px;
  line-height: 1.5;
}

/* Нижний баннер */

.catalog-banner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 30px;
  margin-top: 55px;
  padding: 32px 36px;
  background: #f5f5f5;
  border-radius: 14px;
}

.catalog-banner span {
  display: block;
  margin-bottom: 10px;
  color: #888888;
  font-size: 9px;
  font-weight: 700;
  letter-spacing: 2px;
}

.catalog-banner h2 {
  margin: 0 0 10px;
  font-size: 21px;
}

.catalog-banner p {
  margin: 0;
  color: #777777;
  font-size: 12px;
  line-height: 1.5;
}

.catalog-banner__button {
  flex-shrink: 0;
  padding: 13px 18px;
  color: #ffffff;
  background: #171717;
  border-radius: 8px;
  font-size: 12px;
  font-weight: 600;
  text-decoration: none;
  transition: background 0.2s ease;
}

.catalog-banner__button:hover {
  background: #444444;
}

/* Адаптация */

@media (max-width: 1050px) {
  .home-products {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }

  .hero {
    padding: 35px;
  }
}

@media (max-width: 750px) {
  .home {
    padding: 24px 20px 40px;
  }

  .hero {
    min-height: 320px;
    padding: 32px 28px;
  }

  .hero__decoration {
    width: 38%;
    opacity: 0.5;
  }

  .hero__brand {
    font-size: 150px;
  }

  .home-products {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 16px;
  }

  .home-section {
    margin-top: 38px;
  }

  .catalog-banner {
    align-items: flex-start;
    flex-direction: column;
    margin-top: 45px;
    padding: 28px;
  }
}

@media (max-width: 480px) {
  .home {
    padding: 18px 14px 32px;
  }

  .hero {
    min-height: 350px;
    padding: 28px 22px;
    border-radius: 12px;
  }

  .hero h1 {
    font-size: 34px;
    letter-spacing: -1px;
  }

  .hero__content p {
    max-width: 280px;
    font-size: 12px;
  }

  .hero__decoration {
    width: 100%;
    opacity: 0.2;
  }

  .hero__circle--large {
    width: 250px;
    height: 250px;
  }

  .hero__circle--small {
    width: 180px;
    height: 180px;
  }

  .section-heading {
    align-items: flex-start;
    flex-direction: column;
    gap: 10px;
  }

  .section-heading h2 {
    font-size: 21px;
  }

  .home-products {
    grid-template-columns: 1fr;
  }

  .catalog-banner {
    padding: 24px 20px;
  }

  .catalog-banner h2 {
    font-size: 19px;
  }
}
</style>
