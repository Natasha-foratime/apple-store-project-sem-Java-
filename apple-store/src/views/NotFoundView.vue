
<template>
  <main class="not-found">
    <div class="not-found__content">
      <div class="not-found__logo">
        7<span>cyber</span>
      </div>

      <div class="not-found__number">
        404
      </div>

      <h1>Страница не найдена</h1>

      <p>
        Похоже, такой страницы не существует или она была перемещена.
        Проверьте адрес или вернитесь на главную.
      </p>

      <div class="not-found__actions">
        <RouterLink to="/" class="not-found__button not-found__button--primary">
          На главную
        </RouterLink>

        <RouterLink to="/catalog" class="not-found__button not-found__button--secondary">
          Перейти в каталог
        </RouterLink>
      </div>

      <span class="not-found__caption">
        ERROR 404 — PAGE NOT FOUND
      </span>
    </div>
  </main>
</template>

<style scoped>
.not-found {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 65vh;
  padding: 70px 24px;
  background: #ffffff;
}

.not-found__content {
  width: 100%;
  max-width: 620px;
  text-align: center;
}

.not-found__logo {
  margin-bottom: 35px;
  color: #171717;
  font-size: 25px;
  font-weight: 800;
  letter-spacing: -1px;
}

.not-found__logo span {
  color: #999999;
}

.not-found__number {
  color: #111111;
  font-size: clamp(110px, 25vw, 190px);
  font-weight: 900;
  line-height: 0.95;
  letter-spacing: -12px;
}

.not-found h1 {
  margin: 25px 0 12px;
  color: #171717;
  font-size: 28px;
  font-weight: 700;
}

.not-found p {
  max-width: 440px;
  margin: 0 auto;
  color: #888888;
  font-size: 14px;
  line-height: 1.8;
}

.not-found__actions {
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 30px;
}

.not-found__button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 48px;
  padding: 0 25px;
  border-radius: 8px;
  font-size: 13px;
  font-weight: 600;
  text-decoration: none;
  transition: all 0.2s ease;
}

.not-found__button--primary {
  color: #ffffff;
  background: #171717;
  border: 1px solid #171717;
}

.not-found__button--primary:hover {
  background: #333333;
}

.not-found__button--secondary {
  color: #171717;
  background: #ffffff;
  border: 1px solid #dddddd;
}

.not-found__button--secondary:hover {
  background: #f5f5f5;
}

.not-found__caption {
  display: block;
  margin-top: 65px;
  color: #bbbbbb;
  font-size: 10px;
  font-weight: 600;
  letter-spacing: 2px;
}

@media (max-width: 480px) {
  .not-found {
    min-height: 60vh;
    padding: 50px 20px;
  }

  .not-found__number {
    letter-spacing: -7px;
  }

  .not-found h1 {
    font-size: 23px;
  }

  .not-found__actions {
    flex-direction: column;
  }

  .not-found__button {
    width: 100%;
  }
}
</style>
