
<script setup>
import { ref, computed, onMounted, watch } from 'vue'
import { useRoute } from 'vue-router'
import { useProductStore } from '../stores/productStore'
import { useCategoryStore } from '../stores/categoryStore'
import ProductCard from '../components/product/ProductCard.vue'

const route = useRoute()

const productStore = useProductStore()
const categoryStore = useCategoryStore()

const selectedCategory = ref(null)
const sortOption = ref('default')

const searchQuery = computed(() => {
  return String(route.query.search || '').trim().toLowerCase()
})

const displayedProducts = computed(() => {
  const products = productStore.products

  let result = products

  if (searchQuery.value) {
    result = result.filter((product) => {
      const searchableText = [
        product.name,
        product.title,
        product.brand,
        product.description,
      ]
        .filter(Boolean)
        .join(' ')
        .toLowerCase()

      return searchableText.includes(searchQuery.value)
    })
  }

  const sortedProducts = [...result]

  switch (sortOption.value) {
    case 'price-asc':
      sortedProducts.sort((a, b) => {
        return Number(a.discount_price || a.price) - Number(b.discount_price || b.price)
      })
      break

    case 'price-desc':
      sortedProducts.sort((a, b) => {
        return Number(b.discount_price || b.price) - Number(a.discount_price || a.price)
      })
      break

    case 'rating':
      sortedProducts.sort((a, b) => {
        return Number(b.rating || 0) - Number(a.rating || 0)
      })
      break

    case 'discount':
      sortedProducts.sort((a, b) => {
        const discountA = a.discount_price > 0 && a.discount_price < a.price
          ? a.price - a.discount_price
          : 0

        const discountB = b.discount_price > 0 && b.discount_price < b.price
          ? b.price - b.discount_price
          : 0

        return discountB - discountA
      })
      break
  }

  return sortedProducts
})

const selectCategory = async (categoryId) => {
  selectedCategory.value = categoryId
  await productStore.fetchProductsByCategory(categoryId)
}

const showAllProducts = async () => {
  selectedCategory.value = null
  await productStore.fetchProducts()
}

watch(
  () => route.query.search,
  () => {
    selectedCategory.value = null

    if (productStore.allProducts.length > 0) {
      productStore.products = productStore.allProducts
    }
  }
)

onMounted(async () => {
  await Promise.all([
    productStore.fetchProducts(),
    categoryStore.fetchCategories(),
  ])
})
</script>

<template>
  <main class="catalog">
    <header class="catalog__header">
      <h1>Каталог товаров</h1>
      <p>Выберите технику Apple для себя</p>
    </header>

    <section class="categories">
      <h2>Категории</h2>

      <div class="categories__list">
        <button
          class="categories__button"
          :class="{ 'categories__button--active': selectedCategory === null }"
          @click="showAllProducts"
        >
          Все товары
        </button>

        <button
          v-for="category in categoryStore.categories"
          :key="category.id"
          class="categories__button"
          :class="{
            'categories__button--active': selectedCategory === category.id,
          }"
          @click="selectCategory(category.id)"
        >
          {{ category.name }}
        </button>
      </div>

      <p v-if="categoryStore.isLoading" class="catalog__message">
        Загружаем категории...
      </p>

      <p v-else-if="categoryStore.error" class="catalog__error">
        {{ categoryStore.error }}
      </p>
    </section>

    <section class="products">
      <div class="products__heading">
        <div class="products__title">
          <h2>
            {{ searchQuery ? 'Результаты поиска' : 'Товары' }}
          </h2>

          <span v-if="!productStore.isLoading">
            Найдено: {{ displayedProducts.length }}
          </span>
        </div>

        <label class="products__sort">
          <span>Сортировка:</span>

          <select v-model="sortOption">
            <option value="default">По умолчанию</option>
            <option value="price-asc">Сначала дешевле</option>
            <option value="price-desc">Сначала дороже</option>
            <option value="rating">По рейтингу</option>
            <option value="discount">По размеру скидки</option>
          </select>
        </label>
      </div>

      <p v-if="productStore.isLoading" class="catalog__message">
        Загружаем товары...
      </p>

      <p v-else-if="productStore.error" class="catalog__error">
        {{ productStore.error }}
      </p>

      <p
        v-else-if="displayedProducts.length === 0"
        class="catalog__message"
      >
        {{ searchQuery
          ? 'По вашему запросу ничего не найдено.'
          : 'В этой категории пока нет товаров.' }}
      </p>

      <div v-else class="products__grid">
        <ProductCard
          v-for="product in displayedProducts"
          :key="product.id"
          :product="product"
        />
      </div>
    </section>
  </main>
</template>

<style scoped>
.catalog {
  width: 100%;
  max-width: 1280px;
  margin: 0 auto;
  padding: 40px 24px 60px;
}

.catalog__header {
  margin-bottom: 36px;
}

.catalog__header h1 {
  margin: 0 0 10px;
  color: #171717;
  font-size: 32px;
  font-weight: 700;
  letter-spacing: -0.7px;
}

.catalog__header p {
  margin: 0;
  color: #888888;
  font-size: 15px;
}

.categories {
  margin-bottom: 40px;
}

.categories h2,
.products__heading h2 {
  margin: 0;
  color: #171717;
  font-size: 21px;
  font-weight: 600;
}

.categories__list {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 18px;
}

.categories__button {
  padding: 11px 19px;
  color: #444444;
  background: #ffffff;
  border: 1px solid #e5e5e5;
  border-radius: 12px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s ease;
}

.categories__button:hover {
  background: #f5f5f5;
  border-color: #cccccc;
}

.categories__button--active {
  color: #ffffff;
  background: #171717;
  border-color: #171717;
}

.categories__button--active:hover {
  color: #ffffff;
  background: #333333;
  border-color: #333333;
}

.products__heading {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  margin-bottom: 22px;
}

.products__title {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 12px;
}

.products__title span {
  color: #888888;
  font-size: 13px;
}

.products__sort {
  display: flex;
  align-items: center;
  gap: 10px;
  color: #666666;
  font-size: 13px;
}

.products__sort select {
  min-width: 190px;
  padding: 10px 34px 10px 12px;
  color: #333333;
  background: #ffffff;
  border: 1px solid #e5e5e5;
  border-radius: 10px;
  font: inherit;
  cursor: pointer;
}

.products__sort select:focus {
  outline: none;
  border-color: #888888;
}

.products__grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 24px;
}

.catalog__message,
.catalog__error {
  margin-top: 20px;
  color: #777777;
  font-size: 14px;
}

.catalog__error {
  color: #d93025;
}

@media (max-width: 1050px) {
  .products__grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

@media (max-width: 750px) {
  .catalog {
    padding: 28px 20px 40px;
  }

  .products__heading {
    align-items: flex-start;
    flex-direction: column;
  }

  .products__sort {
    width: 100%;
    justify-content: space-between;
  }

  .products__sort select {
    flex: 1;
    min-width: 0;
    max-width: 240px;
  }

  .products__grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 16px;
  }
}

@media (max-width: 480px) {
  .catalog {
    padding: 24px 14px 32px;
  }

  .catalog__header h1 {
    font-size: 26px;
  }

  .products__sort {
    align-items: flex-start;
    flex-direction: column;
  }

  .products__sort select {
    width: 100%;
    max-width: none;
  }

  .products__grid {
    grid-template-columns: 1fr;
  }
}
</style>
