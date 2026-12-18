<script setup>
import AppHero from '../components/AppHero.vue'

const user = {
  name: 'Иван Иванов',
  email: 'example@yandex.ru',
  role: 'Пользователь'
}
</script>

<template>
  <div class="profile">
    <AppHero />
    <div class="profile-content container">
      <div class="profile-card">
        <div class="profile-avatar">ИИ</div>
        <div class="profile-info">
          <h1 class="profile-name">{{ user.name }}</h1>
          <p class="profile-email">{{ user.email }}</p>
          <p class="profile-role">{{ user.role }}</p>
        </div>
        <button class="btn btn-primary btn-lg" type="button">Выход</button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.profile-content {
  padding: 56px;
  max-width: 1920px;
}
.profile-card {
  display: flex;
  align-items: center;
  gap: 24px;
  background: var(--surface);
  border-radius: 12px;
  padding: 32px;
  max-width: 640px;
}
.profile-avatar {
  width: 120px;
  height: 120px;
  border-radius: 50%;
  background: linear-gradient(140deg, #7ba39c, #4a7169);
  color: #fff;
  font-size: 44px;
  font-weight: 700;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}
.profile-info { flex: 1; }
.profile-name { font-size: 28px; font-weight: 700; margin-bottom: 4px; }
.profile-email { font-size: 16px; color: var(--muted); margin-bottom: 4px; }
.profile-role { font-size: 14px; color: var(--muted-2); }
</style>