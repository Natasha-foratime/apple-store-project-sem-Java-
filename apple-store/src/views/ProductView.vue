
<script setup>
import { ref, computed, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { getProductById } from '../services/productService'
import { useCartStore } from '../stores/cartStore'
import { useFavoriteStore } from '../stores/favoriteStore'

const route = useRoute()
const router = useRouter()

const cartStore = useCartStore()
const favoriteStore = useFavoriteStore()

const product = ref(null)
const isLoading = ref(true)
const error = ref(null)
const selectedImageIndex = ref(0)
const addedToCart = ref(false)

const loadProduct = async (id) => {
  isLoading.value = true
  error.value = null
  product.value = null
  selectedImageIndex.value = 0
  addedToCart.value = false

  try {
    product.value = await getProductById(id)
  } catch (err) {
    console.error('Ошибка загрузки товара:', err)
    error.value = 'Не удалось загрузить товар. Попробуйте позже.'
  } finally {
    isLoading.value = false
  }
}

watch(
  () => route.params.id,
  (id) => {
    if (id) {
      loadProduct(id)
    }
  },
  { immediate: true }
)

const images = computed(() => {
  return product.value?.images || []
})

const currentImage = computed(() => {
  const image = images.value[selectedImageIndex.value]
  return image ? `http://localhost:1452/${image}` : ''
})

const formattedPrice = computed(() => {
  if (!product.value) return ''

  return new Intl.NumberFormat('ru-RU', {
    style: 'currency',
    currency: 'RUB',
    maximumFractionDigits: 0,
  }).format(product.value.price)
})

const hasDiscount = computed(() => {
  if (!product.value) return false

  return (
    product.value.discount_price !== null &&
    Number(product.value.discount_price) < Number(product.value.price)
  )
})

const formattedDiscountPrice = computed(() => {
  if (!product.value) return ''

  return new Intl.NumberFormat('ru-RU', {
    style: 'currency',
    currency: 'RUB',
    maximumFractionDigits: 0,
  }).format(product.value.discount_price)
})

const discountPercent = computed(() => {
  if (!hasDiscount.value) return 0

  return Math.round(
    (1 - Number(product.value.discount_price) / Number(product.value.price)) * 100
  )
})

const isFavorite = computed(() => {
  return product.value
    ? favoriteStore.isFavorite(product.value.id)
    : false
})

const isInCart = computed(() => {
  return product.value
    ? cartStore.isInCart(product.value.id)
    : false
})

const toggleFavorite = () => {
  if (!product.value) return

  favoriteStore.toggleFavorite(product.value.id)
}

const addToCart = () => {
  if (!product.value || !product.value.is_available) return

  cartStore.addToCart(product.value.id)
  addedToCart.value = true
}

const goToCart = () => {
  router.push('/cart')
}

const selectImage = (index) => {
  selectedImageIndex.value = index
}
</script>

<template>
  <main class="product-page">
    <div class="product-page__back">
      <RouterLink to="/catalog">
        ← Вернуться в каталог
      </RouterLink>
    </div>

    <div v-if="isLoading" class="product-page__message">
      Загружаем информацию о товаре...
    </div>

    <div v-else-if="error" class="product-page__error">
      <p>{{ error }}</p>
      <RouterLink to="/catalog">Вернуться в каталог</RouterLink>
    </div>

    <template v-else-if="product">
      <!-- Основная информация -->
      <section class="product">
        <!-- Галерея -->
        <div class="product-gallery">
          <div class="product-gallery__main">
            <span v-if="hasDiscount" class="product-gallery__discount">
              −{{ discountPercent }}%
            </span>

            <img
              v-if="currentImage"
              :src="currentImage"
              :alt="product.name"
              class="product-gallery__image"
            />

            <div v-else class="product-gallery__placeholder">
              Нет изображения
            </div>
          </div>

          <div
            v-if="images.length > 1"
            class="product-gallery__thumbnails"
          >
            <button
              v-for="(image, index) in images"
              :key="index"
              type="button"
              class="product-gallery__thumbnail"
              :class="{
                'product-gallery__thumbnail--active':
                  selectedImageIndex === index,
              }"
              @click="selectImage(index)"
            >
              <img
                :src="`http://localhost:1452/${image}`"
                :alt="`${product.name}, фотография ${index + 1}`"
              />
            </button>
          </div>
        </div>

        <!-- Информация о товаре -->
        <div class="product-info">
          <span class="product-info__brand">
            {{ product.brand || 'APPLE' }}
          </span>

          <h1 class="product-info__title">
            {{ product.name }}
          </h1>

          <div class="product-info__rating">
            <span class="product-info__star">★</span>
            <strong>{{ Number(product.rating || 0).toFixed(1) }}</strong>
            <span class="product-info__reviews">
              {{ product.count_review || 0 }} отзывов
            </span>
          </div>

          <div class="product-info__divider"></div>

          <div class="product-info__price-block">
            <span v-if="hasDiscount" class="product-info__old-price">
              {{ formattedPrice }}
            </span>

            <div class="product-info__price">
              {{ hasDiscount ? formattedDiscountPrice : formattedPrice }}
            </div>

            <span v-if="hasDiscount" class="product-info__saving">
              Вы экономите {{ formattedPrice }}
            </span>
          </div>

          <div
            class="product-info__availability"
            :class="{
              'product-info__availability--unavailable':
                !product.is_available,
            }"
          >
            <span class="product-info__availability-dot"></span>
            {{ product.is_available ? 'В наличии' : 'Нет в наличии' }}
          </div>

          <div class="product-info__actions">
            <button
              type="button"
              class="product-info__buy"
              :disabled="!product.is_available"
              @click="addToCart"
            >
              {{ addedToCart ? 'Добавлено в корзину' : 'Добавить в корзину' }}
            </button>

            <button
              type="button"
              class="product-info__favorite"
              :class="{
                'product-info__favorite--active': isFavorite,
              }"
              :aria-pressed="isFavorite"
              @click="toggleFavorite"
            >
              {{ isFavorite ? '♥ В избранном' : '♡ В избранное' }}
            </button>
          </div>

          <button
            v-if="addedToCart || isInCart"
            type="button"
            class="product-info__cart-link"
            @click="goToCart"
          >
            Перейти в корзину →
          </button>

          <div class="product-info__divider"></div>

          <div class="product-details">
            <div class="product-details__row">
              <span>Бренд</span>
              <strong>{{ product.brand || 'Не указан' }}</strong>
            </div>

            <div class="product-details__row">
              <span>Категория</span>
              <strong>{{ product.category || 'Не указана' }}</strong>
            </div>

            <div class="product-details__row">
              <span>Цвет</span>
              <strong>{{ product.color || 'Не указан' }}</strong>
            </div>

            <div class="product-details__row">
              <span>Страна производства</span>
              <strong>{{ product.country || 'Не указана' }}</strong>
            </div>

            <div class="product-details__row">
              <span>Гарантия</span>
              <strong>
                {{ product.guarantee ? `${product.guarantee} мес.` : 'Не указана' }}
              </strong>
            </div>
          </div>
        </div>
      </section>

      <!-- Характеристики -->
      <section
        v-if="product.characteristics?.length"
        class="characteristics"
      >
        <div class="characteristics__heading">
          <span>ПОДРОБНАЯ ИНФОРМАЦИЯ</span>
          <h2>Характеристики товара</h2>
        </div>

        <div class="characteristics__list">
          <div
            v-for="(item, index) in product.characteristics"
            :key="index"
            class="characteristics__row"
          >
            <span class="characteristics__name">
              {{ item.characteristic }}
            </span>

            <strong class="characteristics__value">
              {{ item.value }}
              {{ item.unit_type && item.unit_type !== 'значение'
                ? item.unit_type
                : '' }}
            </strong>
          </div>
        </div>
      </section>
    </template>
  </main>
</template>

<style scoped>
.product-page {
  width: 100%;
  max-width: 1280px;
  margin: 0 auto;
  padding: 32px 24px 70px;
}

.product-page__back {
  margin-bottom: 30px;
}

.product-page__back a,
.product-page__error a {
  color: #777777;
  font-size: 13px;
  text-decoration: none;
}

.product-page__back a:hover,
.product-page__error a:hover {
  color: #171717;
}

.product-page__message,
.product-page__error {
  padding: 50px 0;
  color: #777777;
  font-size: 15px;
}

.product-page__error {
  color: #d93025;
}

/* Основная информация */

.product {
  display: grid;
  grid-template-columns: minmax(0, 1.1fr) minmax(0, 0.9fr);
  gap: 60px;
  align-items: start;
}

.product-gallery__main {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 480px;
  padding: 35px;
  background: #f8f8f8;
  border-radius: 18px;
}

.product-gallery__image {
  width: 100%;
  height: 410px;
  object-fit: contain;
}

.product-gallery__placeholder {
  color: #999999;
  font-size: 14px;
}

.product-gallery__discount {
  position: absolute;
  top: 20px;
  left: 20px;
  padding: 9px 13px;
  color: #ffffff;
  background: #ef4444;
  border-radius: 7px;
  font-size: 13px;
  font-weight: 700;
}

.product-gallery__thumbnails {
  display: flex;
  gap: 12px;
  margin-top: 16px;
}

.product-gallery__thumbnail {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 78px;
  height: 78px;
  padding: 8px;
  background: #ffffff;
  border: 1px solid #e8e8e8;
  border-radius: 10px;
  cursor: pointer;
}

.product-gallery__thumbnail--active {
  border: 2px solid #171717;
}

.product-gallery__thumbnail img {
  width: 100%;
  height: 100%;
  object-fit: contain;
}

/* Информация */

.product-info {
  padding-top: 10px;
}

.product-info__brand {
  color: #999999;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 2px;
}

.product-info__title {
  margin: 13px 0 16px;
  color: #171717;
  font-size: 34px;
  font-weight: 700;
  line-height: 1.2;
  letter-spacing: -1px;
}

.product-info__rating {
  display: flex;
  align-items: center;
  gap: 9px;
  font-size: 13px;
}

.product-info__star {
  color: #f5b323;
  font-size: 19px;
}

.product-info__rating strong {
  color: #333333;
}

.product-info__reviews {
  color: #999999;
}

.product-info__divider {
  height: 1px;
  margin: 25px 0;
  background: #eeeeee;
}

.product-info__old-price {
  color: #999999;
  font-size: 16px;
  text-decoration: line-through;
}

.product-info__price {
  margin-top: 5px;
  color: #171717;
  font-size: 34px;
  font-weight: 700;
}

.product-info__saving {
  display: inline-block;
  margin-top: 8px;
  color: #27834a;
  font-size: 12px;
}

.product-info__availability {
  display: flex;
  align-items: center;
  gap: 9px;
  margin-top: 25px;
  color: #27834a;
  font-size: 13px;
  font-weight: 600;
}

.product-info__availability--unavailable {
  color: #d93025;
}

.product-info__availability-dot {
  width: 8px;
  height: 8px;
  background: currentColor;
  border-radius: 50%;
}

.product-info__actions {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-top: 22px;
}

.product-info__buy,
.product-info__favorite {
  width: 100%;
  min-height: 50px;
  border-radius: 10px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.2s ease;
}

.product-info__buy {
  color: #ffffff;
  background: #171717;
  border: 1px solid #171717;
}

.product-info__buy:hover:not(:disabled) {
  background: #333333;
}

.product-info__buy:disabled {
  background: #cccccc;
  border-color: #cccccc;
  cursor: not-allowed;
}

.product-info__favorite {
  color: #171717;
  background: #ffffff;
  border: 1px solid #dddddd;
}

.product-info__favorite:hover {
  background: #f5f5f5;
}

.product-info__favorite--active {
  color: #ef4444;
  border-color: #ef4444;
}

.product-info__cart-link {
  margin-top: 14px;
  padding: 0;
  color: #555555;
  background: transparent;
  border: none;
  font-size: 13px;
  cursor: pointer;
}

.product-info__cart-link:hover {
  color: #000000;
}

/* Краткие характеристики */

.product-details {
  display: flex;
  flex-direction: column;
  gap: 17px;
}

.product-details__row {
  display: flex;
  justify-content: space-between;
  gap: 20px;
  font-size: 13px;
}

.product-details__row span {
  color: #888888;
}

.product-details__row strong {
  color: #333333;
  font-weight: 600;
  text-align: right;
}

/* Подробные характеристики */

.characteristics {
  margin-top: 75px;
}

.characteristics__heading {
  margin-bottom: 25px;
}

.characteristics__heading > span {
  color: #999999;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 2px;
}

.characteristics__heading h2 {
  margin: 10px 0 0;
  color: #171717;
  font-size: 26px;
}

.characteristics__list {
  max-width: 850px;
  border-top: 1px solid #eeeeee;
}

.characteristics__row {
  display: flex;
  justify-content: space-between;
  gap: 25px;
  padding: 18px 5px;
  border-bottom: 1px solid #eeeeee;
  font-size: 14px;
}

.characteristics__name {
  color: #888888;
}

.characteristics__value {
  color: #171717;
  font-weight: 600;
  text-align: right;
}

/* Адаптация */

@media (max-width: 900px) {
  .product {
    grid-template-columns: 1fr 1fr;
    gap: 30px;
  }

  .product-gallery__main {
    min-height: 380px;
  }

  .product-gallery__image {
    height: 330px;
  }

  .product-info__title {
    font-size: 28px;
  }
}

@media (max-width: 650px) {
  .product-page {
    padding: 24px 18px 45px;
  }

  .product {
    grid-template-columns: 1fr;
    gap: 30px;
  }

  .product-gallery__main {
    min-height: 340px;
  }

  .product-gallery__image {
    height: 290px;
  }

  .product-info__title {
    font-size: 27px;
  }

  .characteristics {
    margin-top: 50px;
  }

  .characteristics__heading h2 {
    font-size: 22px;
  }
}

@media (max-width: 400px) {
  .product-gallery__main {
    min-height: 280px;
  }

  .product-gallery__image {
    height: 240px;
  }

  .characteristics__row {
    font-size: 12px;
  }
}
</style>
