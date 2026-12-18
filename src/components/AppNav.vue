<script setup>
import { useRoute } from 'vue-router'

const route = useRoute()

const items = [
  { to: '/equipment', label: 'Аппаратура', key: 'equipment' },
  { to: '/people', label: 'Люди', key: 'people' },
  { to: '/space', label: 'Пространство', key: 'space' },
  { to: '/profile', label: 'Профиль', key: 'profile' }
]

function isActive(key) {
  return route.name === key
}
</script>

<template>
  <nav class="sbr-nav" aria-label="Основная навигация">
    <div class="nav-inner">
      <div class="nav-logo" aria-hidden="true">
        <svg width="64" height="64" viewBox="0 0 64 64" fill="none">
          <rect x="0.5" y="0.5" width="63" height="63" rx="12" fill="none" stroke="#FFFFFF" stroke-opacity="0.9"/>
          <path d="M46 18 26 38l-4 6 6-4 20-20-2-2z" fill="#FFFFFF"/>
          <path d="M46 18l-4-4-6 6h5l5 5v-7z" fill="#FFFFFF" opacity="0.6"/>
        </svg>
      </div>
      <ul class="nav-links">
        <li v-for="item in items" :key="item.key">
          <router-link :to="item.to" class="nav-link" :class="{ active: isActive(item.key) }">
            {{ item.label }}
          </router-link>
        </li>
      </ul>
      <div class="nav-user" aria-label="Профиль пользователя">
        <span class="avatar" aria-hidden="true"></span>
      </div>
    </div>
  </nav>
</template>

<style scoped>
.sbr-nav {
  background: var(--green-dark-2);
  height: 64px;
  display: flex;
  align-items: center;
}
.nav-inner {
  width: 100%;
  max-width: 1920px;
  margin: 0 auto;
  padding: 0 56px;
  display: flex;
  align-items: center;
  gap: 48px;
}
.nav-logo { display: flex; align-items: center; flex-shrink: 0; }
.nav-logo svg { width: 48px; height: 48px; }
.nav-links {
  display: flex;
  list-style: none;
  gap: 40px;
  margin: 0;
  padding: 0;
  flex-wrap: nowrap;
}
.nav-link {
  color: #fff;
  font-size: 24px;
  font-weight: 600;
  padding: 8px 2px;
  border-bottom: 2px solid transparent;
  white-space: nowrap;
}
.nav-link:hover { color: #e4f2ef; }
.nav-link.active { border-bottom-color: #fff; }
.nav-user { margin-left: auto; }
.avatar {
  width: 44px;
  height: 44px;
  border-radius: var(--radius-full);
  background: #9aa6a4;
  display: inline-block;
}
@media (max-width: 900px) {
  .nav-inner { padding: 0 20px; gap: 20px; }
  .nav-links { gap: 18px; }
  .nav-link { font-size: 17px; }
  .nav-logo svg { width: 40px; height: 40px; }
}
@media (max-width: 560px) {
  .nav-logo { display: none; }
  .nav-inner { gap: 12px; padding: 0 12px; }
  .nav-links { gap: 12px; flex: 1; justify-content: space-between; }
  .nav-link { font-size: 14px; }
  .nav-user { display: none; }
}
</style>