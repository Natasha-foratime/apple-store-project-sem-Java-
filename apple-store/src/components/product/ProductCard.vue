
<script setup>
import { computed } from 'vue'
import { useFavoriteStore } from '../../stores/favoriteStore'
import { useCartStore } from '../../stores/cartStore'

const props = defineProps({
  product: {
    type: Object,
    required: true,
  },
})

const favoriteStore = useFavoriteStore()
const cartStore = useCartStore()

const imageUrl = computed(() => {
  const image = props.product.images?.[0]
  return image ? `http://localhost:1452/${image}` : ''
})

const isFavorite = computed(() => {
  return favoriteStore.isFavorite(props.product.id)
})

const formattedPrice = computed(() => {
  return new Intl.NumberFormat('ru-RU', {
    style: 'currency',
    currency: 'RUB',
    maximumFractionDigits: 0,
  }).format(props.product.price)
})

const hasDiscount = computed(() => {
  return (
    props.product.discount_price !== null &&
    props.product.discount_price < props.product.price
  )
})

const formattedDiscountPrice = computed(() => {
  return new Intl.NumberFormat('ru-RU', {
    style: 'currency',
    currency: 'RUB',
    maximumFractionDigits: 0,
  }).format(props.product.discount_price)
})

const rating = computed(() => {
  return Math.max(0, Math.min(5, Number(props.product.rating) || 0))
})

const toggleFavorite = () => {
  favoriteStore.toggleFavorite(props.product.id)
}

const addToCart = () => {
  if (!props.product.is_available) return

  cartStore.addToCart(props.product.id)
}
</script>

<template>
  <article class="product-card">
    <div class="product-card__image-wrapper">
      <span v-if="hasDiscount" class="product-card__discount">
        Скидка
      </span>

      <button
        class="product-card__favorite"
        :class="{ 'product-card__favorite--active': isFavorite }"
        type="button"
        :aria-label="isFavorite ? 'Удалить из избранного' : 'Добавить в избранное'"
        :aria-pressed="isFavorite"
        @click="toggleFavorite"
      >
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M20.8 8.7c0 4.2-8.8 10.3-8.8 10.3S3.2 12.9 3.2 8.7A4.2 4.2 0 0 1 12 6.6a4.2 4.2 0 0 1 8.8 2.1Z"
            stroke="currentColor"
            stroke-width="1.7"
            stroke-linejoin="round"
          />
        </svg>
      </button>

      <router-link
        :to="`/product/${product.id}`"
        class="product-card__image-link"
      >
        <img
          v-if="imageUrl"
          :src="imageUrl"
          :alt="product.name"
          class="product-card__image"
        />

        <div v-else class="product-card__image-placeholder">
          Нет изображения
        </div>
      </router-link>
    </div>

    <div class="product-card__content">
      <p class="product-card__brand">
        {{ product.brand || 'APPLE' }}
      </p>

      <router-link
        :to="`/product/${product.id}`"
        class="product-card__title-link"
      >
        <h3 class="product-card__title">
          {{ product.name }}
        </h3>
      </router-link>

      <div class="product-card__rating">
        <div class="product-card__stars">
          <span
            v-for="star in 5"
            :key="star"
            :class="{ 'product-card__star--active': star <= Math.round(rating) }"
          >
            ★
          </span>
        </div>

        <span class="product-card__rating-value">
          {{ rating.toFixed(1) }}
        </span>

        <span class="product-card__reviews">
          ({{ product.count_review || 0 }})
        </span>
      </div>

      <div class="product-card__prices">
        <span v-if="hasDiscount" class="product-card__old-price">
          {{ formattedPrice }}
        </span>

        <span class="product-card__price">
          {{ hasDiscount ? formattedDiscountPrice : formattedPrice }}
        </span>
      </div>

      <p
        class="product-card__availability"
        :class="{
          'product-card__availability--unavailable': !product.is_available,
        }"
      >
        {{ product.is_available ? 'В наличии' : 'Нет в наличии' }}
      </p>

      <button
        class="product-card__buy-button"
        type="button"
        :disabled="!product.is_available"
        @click="addToCart"
      >
        Купить
      </button>
    </div>
  </article>
</template>

<style scoped>
.product-card {
  display: flex;
  flex-direction: column;
  min-width: 0;
  overflow: hidden;
  padding: 10px;
  background: #ffffff;
  border: 1px solid #eeeeee;
  border-radius: 20px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.03);
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.product-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 12px 30px rgba(0, 0, 0, 0.07);
}

.product-card__image-wrapper {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  height: 220px;
  padding: 22px;
  background: #ffffff;
}

.product-card__image-link {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 100%;
}

.product-card__image {
  width: 100%;
  height: 100%;
  object-fit: contain;
  transition: transform 0.3s ease;
}

.product-card:hover .product-card__image {
  transform: scale(1.05);
}

.product-card__image-placeholder {
  color: #999999;
  font-size: 14px;
}

.product-card__favorite {
  position: absolute;
  z-index: 2;
  top: 5px;
  right: 5px;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 38px;
  height: 38px;
  color: #777777;
  background: #f5f5f5;
  border: none;
  border-radius: 50%;
  cursor: pointer;
  transition: color 0.2s ease, background 0.2s ease;
}

.product-card__favorite svg {
  width: 20px;
  height: 20px;
}

.product-card__favorite:hover,
.product-card__favorite--active {
  color: #ef4444;
  background: #eeeeee;
}

.product-card__favorite--active svg {
  fill: #ef4444;
}

.product-card__discount {
  position: absolute;
  z-index: 1;
  top: 5px;
  left: 5px;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 54px;
  height: 54px;
  color: #ffffff;
  background: #ef4444;
  border-radius: 50%;
  font-size: 10px;
  font-weight: 700;
  text-transform: uppercase;
}

.product-card__content {
  display: flex;
  flex: 1;
  flex-direction: column;
  padding: 12px;
}

.product-card__brand {
  margin: 0 0 7px;
  color: #999999;
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 1.2px;
  text-transform: uppercase;
}

.product-card__title-link {
  color: inherit;
  text-decoration: none;
}

.product-card__title {
  min-height: 44px;
  margin: 0 0 12px;
  color: #171717;
  font-size: 16px;
  font-weight: 600;
  line-height: 1.4;
}

.product-card__rating {
  display: flex;
  align-items: center;
  gap: 7px;
  margin-bottom: 16px;
}

.product-card__stars {
  display: flex;
  gap: 2px;
  color: #dddddd;
  font-size: 15px;
}

.product-card__star--active {
  color: #f5b323;
}

.product-card__rating-value {
  color: #555555;
  font-size: 13px;
  font-weight: 600;
}

.product-card__reviews {
  color: #999999;
  font-size: 12px;
}

.product-card__prices {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 9px;
  padding-top: 12px;
  border-top: 1px solid #eeeeee;
}

.product-card__old-price {
  color: #999999;
  font-size: 13px;
  text-decoration: line-through;
}

.product-card__price {
  color: #171717;
  font-size: 20px;
  font-weight: 700;
}

.product-card__availability {
  margin: 12px 0 16px;
  color: #27834a;
  font-size: 12px;
  font-weight: 500;
}

.product-card__availability--unavailable {
  color: #d93025;
}

.product-card__buy-button {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  min-height: 44px;
  margin-top: auto;
  color: #ffffff;
  background: #171717;
  border: none;
  border-radius: 10px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.2s ease;
}

.product-card__buy-button:hover:not(:disabled) {
  background: #333333;
}

.product-card__buy-button:disabled {
  background: #cccccc;
  cursor: not-allowed;
}
</style>
