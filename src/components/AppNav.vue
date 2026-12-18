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
  </nav>
</template>

<style scoped>
.sbr-nav {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(12, 26, 22, 0.82);
  border-top: 1px solid rgba(255, 255, 255, 0.18);
  backdrop-filter: blur(4px);
  min-height: 84px;
  display: flex;
  align-items: center;
  padding: 0 56px;
  z-index: 5;
}
.nav-logo { display: flex; align-items: center; flex-shrink: 0; }
.nav-logo svg { width: 56px; height: 56px; }
.nav-links {
  display: flex;
  list-style: none;
  gap: 44px;
  margin: 0;
  margin-left: auto;
  padding: 0;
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
.nav-user { margin-left: 32px; }
.avatar {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: #a8b4b1;
  display: inline-block;
}

@media (max-width: 900px) {
  .sbr-nav { padding: 0 24px; min-height: 64px; }
  .nav-links { gap: 22px; }
  .nav-link { font-size: 18px; }
  .nav-logo svg { width: 40px; height: 40px; }
}
@media (max-width: 560px) {
  .sbr-nav { padding: 0 12px; }
  .nav-logo { display: none; }
  .nav-links { gap: 14px; margin: 0 auto; }
  .nav-link { font-size: 14px; }
  .nav-user { display: none; }
}
</style>