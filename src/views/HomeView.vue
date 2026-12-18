<script setup>
import AppHero from '../components/AppHero.vue'
</script>

<template>
  <div class="home">
    <AppHero />
    <div class="home-body container">
      <p class="home-note">
        Домашняя страница сервиса бронирования ресурсов. Выберите раздел в меню — Аппаратура, Люди, Пространство или Профиль.
      </p>
    </div>
  </div>
</template>

<style scoped>
.home-body {
  padding: 60px 56px 120px;
  display: flex;
  justify-content: center;
}
.home-note {
  font-size: 20px;
  color: var(--muted);
  max-width: 800px;
  text-align: center;
}
</style>