<script setup>
import { useRouter } from 'vue-router'
import AppNav from './AppNav.vue'

const router = useRouter()
</script>

<!--
  Герой по макету Figma «Redesign» (СБР — Сервис бронирования ресурсов).
  Фон — фото переговорной из макета, поверх — СБР, кнопки и рыбатекст. Внизу — навигация.
-->
<template>
  <section class="hero">
    <!-- Фон: фото переговорной из макета -->
    <div class="hero-photo" aria-hidden="true">
      <img src="/bg-meeting.jpg" alt="" />
      <div class="hero-dim"></div>
    </div>

    <div class="hero-content">
      <div class="hero-brand-row">
        <span class="hero-icon" aria-hidden="true">
          <svg width="56" height="56" viewBox="0 0 64 64" fill="none">
            <rect x="0.5" y="0.5" width="63" height="63" rx="12" fill="none" stroke="#FFFFFF"/>
            <path d="M46 18 26 38l-4 6 6-4 20-20-2-2z" fill="#FFFFFF"/>
            <path d="M46 18l-4-4-6 6h5l5 5v-7z" fill="#FFFFFF" opacity="0.6"/>
          </svg>
        </span>
        <span class="hero-sbr">СБР</span>
        <h1 class="hero-title">Сервис бронирования ресурсов</h1>
      </div>

      <div class="hero-actions">
        <button class="pill pill-light" type="button" @click="router.push('/profile')">Вход</button>
        <button class="pill pill-light pill-wide" type="button" @click="router.push('/profile')">Регистрация</button>
      </div>

      <p class="hero-text">
        Рыбатекст используется дизайнерами, проектировщиками и фронтендерами, когда нужно быстро заполнить макеты или прототипы содержимым. Это тестовый контент, который не должен нести никакого смысла, лишь показать наличие самого текста или продемонстрировать типографику в деле.
      </p>
    </div>

    <AppNav />
  </section>
</template>

<style scoped>
.hero {
  position: relative;
  min-height: 1035px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  overflow: hidden;
  padding-bottom: 84px;
  background: linear-gradient(180deg, #0d2a23 0%, #0a221c 55%, #081c17 100%);
}
/* Фон-фото переговорной */
.hero-photo { position: absolute; inset: 0; }
.hero-photo img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}
.hero-dim {
  position: absolute; inset: 0;
  background:
    radial-gradient(1000px 480px at 50% 26%, rgba(12,32,26,0.18) 0%, transparent 60%),
    linear-gradient(180deg, rgba(8,24,19,0.62) 0%, rgba(8,22,18,0.5) 45%, rgba(6,18,15,0.92) 100%);
}
.hero-content { position: relative; width: 100%; max-width: 1240px; margin: 0 auto; padding: 40px 32px; z-index: 2; }
.hero-brand-row { display: flex; align-items: center; justify-content: center; gap: 20px; flex-wrap: wrap; }
.hero-icon { display: inline-flex; color: #fff; margin-top: -28px; }
.hero-sbr { font-size: 128px; font-weight: 600; color: #fff; line-height: 0.9; text-shadow: 0 2px 20px rgba(0,0,0,0.4); }
.hero-title { font-size: 40px; font-weight: 400; color: #fff; text-align: left; line-height: 1.05; max-width: 560px; text-shadow: 0 2px 16px rgba(0,0,0,0.4); }
.hero-actions { display: flex; gap: 24px; justify-content: center; margin-top: 44px; }
.pill-light { background: #fff; color: #000; }
.pill-wide { padding: 0 40px; }
.hero-text { color: #fff; font-size: 24px; line-height: 1.5; max-width: 920px; margin: 40px auto 0; text-shadow: 0 1px 12px rgba(0,0,0,0.5); }

@media (max-width: 900px) {
  .hero { min-height: 640px; }
  .hero-sbr { font-size: 84px; }
  .hero-title { font-size: 26px; text-align: center; }
  .hero-text { font-size: 18px; }
}
@media (max-width: 640px) {
  .hero { min-height: 580px; }
  .hero-sbr { font-size: 64px; }
  .hero-title { font-size: 22px; }
  .pill { height: 50px; font-size: 20px; }
  .pill-wide { padding: 0 28px; }
  .hero-actions { gap: 12px; }
  .hero-text { font-size: 16px; }
}
</style>