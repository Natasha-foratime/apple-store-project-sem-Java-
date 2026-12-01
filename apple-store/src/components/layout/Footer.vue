
<template>
  <footer class="footer">
    <div class="footer__container">
      <div class="footer__main">
        <div class="footer__about">
          <RouterLink to="/" class="footer__logo">
            7<span>cyber</span>
          </RouterLink>

          <p class="footer__description">
            Технологии для тех, кто выбирает лучшее.
            Оригинальная техника и аксессуары в одном месте.
          </p>
        </div>

        <div class="footer__column">
          <h3>Магазин</h3>
          <RouterLink to="/">Главная</RouterLink>
          <RouterLink to="/catalog">Каталог</RouterLink>
          <RouterLink to="/favorites">Избранное</RouterLink>
          <RouterLink to="/cart">Корзина</RouterLink>
        </div>

        <div class="footer__column">
          <h3>Покупателям</h3>
          <RouterLink to="/catalog">Все товары</RouterLink>
          <RouterLink to="/favorites">Понравившиеся товары</RouterLink>
          <RouterLink to="/cart">Моя корзина</RouterLink>
        </div>

        <div class="footer__column footer__contacts">
          <h3>Контакты</h3>
          <span>Интернет-магазин 7cyber</span>
          <span>Техника Apple</span>
          <RouterLink to="/catalog">Перейти к покупкам →</RouterLink>
        </div>
      </div>

      <div class="footer__bottom">
        <p>© {{ currentYear }} 7cyber. Все права защищены.</p>
        <p>Технологии. Качество. Стиль.</p>
      </div>
    </div>
  </footer>
</template>

<script setup>
const currentYear = new Date().getFullYear()
</script>

<style scoped>
.footer {
  margin-top: 70px;
  color: #ffffff;
  background: #111111;
}

.footer__container {
  width: 100%;
  max-width: 1280px;
  margin: 0 auto;
  padding: 55px 24px 22px;
}

.footer__main {
  display: grid;
  grid-template-columns: 1.5fr 1fr 1fr 1fr;
  gap: 45px;
  padding-bottom: 45px;
}

.footer__logo {
  display: inline-block;
  color: #ffffff;
  font-size: 29px;
  font-weight: 800;
  letter-spacing: -1.5px;
  text-decoration: none;
}

.footer__logo span {
  color: #999999;
}

.footer__description {
  max-width: 270px;
  margin-top: 16px;
  color: #999999;
  font-size: 13px;
  line-height: 1.8;
}

.footer__column {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 14px;
}

.footer__column h3 {
  margin: 5px 0 7px;
  color: #ffffff;
  font-size: 14px;
  font-weight: 700;
}

.footer__column a,
.footer__column span {
  color: #999999;
  font-size: 13px;
  line-height: 1.5;
  text-decoration: none;
  transition: color 0.2s ease;
}

.footer__column a:hover {
  color: #ffffff;
}

.footer__contacts a {
  margin-top: 4px;
  color: #ffffff;
}

.footer__bottom {
  display: flex;
  justify-content: space-between;
  gap: 20px;
  padding-top: 22px;
  border-top: 1px solid #333333;
}

.footer__bottom p {
  margin: 0;
  color: #777777;
  font-size: 11px;
}

@media (max-width: 800px) {
  .footer__main {
    grid-template-columns: repeat(2, 1fr);
    gap: 35px;
  }
}

@media (max-width: 480px) {
  .footer__container {
    padding: 40px 20px 20px;
  }

  .footer__main {
    grid-template-columns: 1fr 1fr;
    gap: 30px 18px;
  }

  .footer__about {
    grid-column: 1 / -1;
  }

  .footer__bottom {
    flex-direction: column;
    gap: 10px;
  }
}
</style>
