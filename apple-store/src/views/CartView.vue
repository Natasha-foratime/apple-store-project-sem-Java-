
<script setup>
import { computed, onMounted } from 'vue'
import { useCartStore } from '../stores/cartStore'
import { useProductStore } from '../stores/productStore'

const cartStore = useCartStore()
const productStore = useProductStore()

const cartProducts = computed(() => {
  return cartStore.items
    .map((item) => {
      const product = productStore.allProducts.find(
        (product) => product.id === item.productId
      )

      if (!product) return null

      return {
        ...product,
        quantity: item.quantity,
      }
    })
    .filter(Boolean)
})

const getPrice = (product) => {
  if (
    product.discount_price !== null &&
    product.discount_price < product.price
  ) {
    return product.discount_price
  }

  return product.price
}

const formatPrice = (price) => {
  return new Intl.NumberFormat('ru-RU', {
    style: 'currency',
    currency: 'RUB',
    maximumFractionDigits: 0,
  }).format(price)
}

const totalPrice = computed(() => {
  return cartProducts.value.reduce((total, product) => {
    return total + getPrice(product) * product.quantity
  }, 0)
})

const changeQuantity = (productId, quantity) => {
  cartStore.updateQuantity(productId, quantity)
}

const removeProduct = (productId) => {
  cartStore.removeFromCart(productId)
}

const clearCart = () => {
  cartStore.clearCart()
}

onMounted(async () => {
  if (productStore.allProducts.length === 0) {
    await productStore.fetchProducts()
  }
})
</script>

<template>
  <main class="cart-page">
    <div class="cart-page__container">
      <header class="cart-page__header">
        <div>
          <p class="cart-page__eyebrow">APPLE STORE</p>
          <h1>Корзина</h1>
          <p class="cart-page__subtitle">
            Ваши выбранные товары
          </p>
        </div>

        <button
          v-if="cartStore.items.length > 0"
          class="cart-page__clear"
          type="button"
          @click="clearCart"
        >
          Очистить корзину
        </button>
      </header>

      <div v-if="productStore.isLoading" class="cart-page__message">
        Загружаем товары...
      </div>

      <div v-else-if="productStore.error" class="cart-page__message">
        {{ productStore.error }}
      </div>

      <div v-else-if="cartStore.items.length === 0" class="cart-empty">
        <div class="cart-empty__icon">🛒</div>
        <h2>Корзина пока пуста</h2>
        <p>Добавьте понравившиеся товары из каталога.</p>
        <router-link to="/catalog" class="cart-empty__button">
          Перейти в каталог
        </router-link>
      </div>

      <div v-else-if="cartProducts.length === 0" class="cart-page__message">
        Не удалось найти товары из корзины. Попробуйте обновить страницу.
      </div>

      <div v-else class="cart-layout">
        <section class="cart-list">
          <article
            v-for="product in cartProducts"
            :key="product.id"
            class="cart-item"
          >
            <router-link
              :to="`/product/${product.id}`"
              class="cart-item__image-wrapper"
            >
              <img
                v-if="product.images?.[0]"
                :src="`http://localhost:1452/${product.images[0]}`"
                :alt="product.name"
                class="cart-item__image"
              />
              <span v-else class="cart-item__no-image">
                Нет фото
              </span>
            </router-link>

            <div class="cart-item__info">
              <p class="cart-item__brand">
                {{ product.brand || 'APPLE' }}
              </p>

              <router-link
                :to="`/product/${product.id}`"
                class="cart-item__name"
              >
                {{ product.name }}
              </router-link>

              <p
                class="cart-item__availability"
                :class="{
                  'cart-item__availability--unavailable': !product.is_available,
                }"
              >
                {{ product.is_available ? 'В наличии' : 'Нет в наличии' }}
              </p>

              <div class="cart-item__bottom">
                <div class="cart-item__quantity">
                  <button
                    type="button"
                    aria-label="Уменьшить количество"
                    @click="changeQuantity(product.id, product.quantity - 1)"
                  >
                    −
                  </button>

                  <span>{{ product.quantity }}</span>

                  <button
                    type="button"
                    aria-label="Увеличить количество"
                    @click="changeQuantity(product.id, product.quantity + 1)"
                  >
                    +
                  </button>
                </div>

                <button
                  class="cart-item__remove"
                  type="button"
                  @click="removeProduct(product.id)"
                >
                  Удалить
                </button>
              </div>
            </div>

            <div class="cart-item__price">
              <span v-if="product.discount_price !== null && product.discount_price < product.price" class="cart-item__old-price">
                {{ formatPrice(product.price) }}
              </span>

              <strong>
                {{ formatPrice(getPrice(product) * product.quantity) }}
              </strong>

              <span class="cart-item__unit-price">
                {{ formatPrice(getPrice(product)) }} / шт.
              </span>
            </div>
          </article>
        </section>

        <aside class="cart-summary">
          <h2>Ваш заказ</h2>

          <div class="cart-summary__row">
            <span>Товаров</span>
            <span>{{ cartStore.totalItems }} шт.</span>
          </div>

          <div class="cart-summary__row cart-summary__total">
            <span>Итого</span>
            <strong>{{ formatPrice(totalPrice) }}</strong>
          </div>

          <button
            class="cart-summary__checkout"
            type="button"
            disabled
          >
            Оформление заказа
          </button>

          <p class="cart-summary__note">
            Оформление заказа будет доступно после подключения соответствующей функции.
          </p>

          <router-link to="/catalog" class="cart-summary__continue">
            Продолжить покупки
          </router-link>
        </aside>
      </div>
    </div>
  </main>
</template>

<style scoped>
.cart-page {
  min-height: 80vh;
  padding: 55px 24px 80px;
  background: #f7f7f8;
}

.cart-page__container {
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
}

.cart-page__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  margin-bottom: 35px;
}

.cart-page__eyebrow {
  margin: 0 0 8px;
  color: #999999;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 2px;
}

.cart-page__header h1 {
  margin: 0;
  color: #171717;
  font-size: 36px;
}

.cart-page__subtitle {
  margin: 8px 0 0;
  color: #888888;
  font-size: 15px;
}

.cart-page__clear {
  padding: 11px 16px;
  color: #777777;
  background: #ffffff;
  border: 1px solid #eeeeee;
  border-radius: 10px;
  cursor: pointer;
}

.cart-page__clear:hover {
  color: #d93025;
  border-color: #d93025;
}

.cart-page__message {
  padding: 35px;
  color: #777777;
  text-align: center;
  background: #ffffff;
  border: 1px solid #eeeeee;
  border-radius: 18px;
}

.cart-empty {
  padding: 70px 20px;
  text-align: center;
  background: #ffffff;
  border: 1px solid #eeeeee;
  border-radius: 20px;
}

.cart-empty__icon {
  margin-bottom: 20px;
  font-size: 48px;
}

.cart-empty h2 {
  margin: 0 0 10px;
  color: #171717;
  font-size: 24px;
}

.cart-empty p {
  margin: 0 0 25px;
  color: #888888;
}

.cart-empty__button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 44px;
  padding: 0 25px;
  color: #ffffff;
  background: #171717;
  border-radius: 10px;
  font-size: 14px;
  font-weight: 600;
  text-decoration: none;
}

.cart-layout {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 330px;
  align-items: start;
  gap: 25px;
}

.cart-list {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.cart-item {
  display: grid;
  grid-template-columns: 130px minmax(0, 1fr) auto;
  gap: 22px;
  align-items: center;
  padding: 20px;
  background: #ffffff;
  border: 1px solid #eeeeee;
  border-radius: 18px;
}

.cart-item__image-wrapper {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 130px;
  padding: 10px;
  background: #fafafa;
  border-radius: 12px;
}

.cart-item__image {
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.cart-item__no-image {
  color: #999999;
  font-size: 12px;
}

.cart-item__brand {
  margin: 0 0 7px;
  color: #999999;
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 1px;
  text-transform: uppercase;
}

.cart-item__name {
  color: #171717;
  font-size: 17px;
  font-weight: 600;
  text-decoration: none;
}

.cart-item__name:hover {
  text-decoration: underline;
}

.cart-item__availability {
  margin: 9px 0 15px;
  color: #27834a;
  font-size: 12px;
}

.cart-item__availability--unavailable {
  color: #d93025;
}

.cart-item__bottom {
  display: flex;
  align-items: center;
  gap: 18px;
}

.cart-item__quantity {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 5px;
  border: 1px solid #eeeeee;
  border-radius: 9px;
}

.cart-item__quantity button {
  width: 27px;
  height: 27px;
  color: #171717;
  background: #f5f5f5;
  border: none;
  border-radius: 6px;
  font-size: 18px;
  cursor: pointer;
}

.cart-item__quantity span {
  min-width: 15px;
  color: #171717;
  font-size: 14px;
  text-align: center;
}

.cart-item__remove {
  padding: 0;
  color: #999999;
  background: none;
  border: none;
  font-size: 12px;
  cursor: pointer;
}

.cart-item__remove:hover {
  color: #d93025;
}

.cart-item__price {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 7px;
  color: #171717;
  white-space: nowrap;
}

.cart-item__price strong {
  font-size: 18px;
}

.cart-item__old-price {
  color: #999999;
  font-size: 12px;
  text-decoration: line-through;
}

.cart-item__unit-price {
  color: #999999;
  font-size: 11px;
}

.cart-summary {
  padding: 25px;
  background: #ffffff;
  border: 1px solid #eeeeee;
  border-radius: 18px;
}

.cart-summary h2 {
  margin: 0 0 25px;
  color: #171717;
  font-size: 20px;
}

.cart-summary__row {
  display: flex;
  justify-content: space-between;
  gap: 15px;
  margin-bottom: 18px;
  color: #777777;
  font-size: 14px;
}

.cart-summary__total {
  align-items: center;
  padding-top: 18px;
  color: #171717;
  border-top: 1px solid #eeeeee;
  font-size: 16px;
}

.cart-summary__total strong {
  font-size: 23px;
}

.cart-summary__checkout {
  width: 100%;
  min-height: 48px;
  margin-top: 10px;
  color: #ffffff;
  background: #171717;
  border: none;
  border-radius: 10px;
  font-weight: 600;
  cursor: not-allowed;
  opacity: 0.45;
}

.cart-summary__note {
  margin: 12px 0 18px;
  color: #999999;
  font-size: 11px;
  line-height: 1.5;
  text-align: center;
}

.cart-summary__continue {
  display: block;
  color: #555555;
  font-size: 13px;
  text-align: center;
  text-decoration: none;
}

.cart-summary__continue:hover {
  color: #171717;
  text-decoration: underline;
}

@media (max-width: 900px) {
  .cart-layout {
    grid-template-columns: 1fr;
  }

  .cart-summary {
    max-width: none;
  }
}

@media (max-width: 600px) {
  .cart-page {
    padding: 35px 15px 55px;
  }

  .cart-page__header {
    align-items: flex-start;
    flex-direction: column;
  }

  .cart-page__header h1 {
    font-size: 29px;
  }

  .cart-item {
    grid-template-columns: 90px minmax(0, 1fr);
    gap: 14px;
    padding: 13px;
  }

  .cart-item__image-wrapper {
    height: 100px;
  }

  .cart-item__price {
    grid-column: 2;
    align-items: flex-start;
  }

  .cart-item__bottom {
    flex-wrap: wrap;
    gap: 12px;
  }
}
</style>
