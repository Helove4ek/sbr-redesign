<script setup>
import { useRouter } from 'vue-router'

const props = defineProps({
  mode: { type: String, default: 'static' } // static | auth
})

const router = useRouter()

const showRegister = true
</script>

<template>
  <section class="hero">
    <div class="hero-bg" aria-hidden="true"></div>
    <div class="hero-content">
      <div class="hero-brand">
        <span class="hero-logo" aria-hidden="true">
          <svg width="56" height="56" viewBox="0 0 64 64" fill="none">
            <rect x="0.5" y="0.5" width="63" height="63" rx="12" fill="none" stroke="#fff"/>
            <path d="M46 18 26 38l-4 6 6-4 20-20-2-2z" fill="#fff"/>
          </svg>
        </span>
        <span class="hero-sbr">СБР</span>
        <span class="hero-title">Сервис бронирования ресурсов</span>
      </div>

      <div class="hero-actions">
        <button v-if="showRegister" class="pill pill-light" type="button" @click="router.push('/profile')">Регистрация</button>
        <button class="pill pill-light pill-narrow" type="button" @click="router.push('/profile')">Вход</button>
      </div>

      <p class="hero-text">
        Рыбатекст используется дизайнерами, проектировщиками и фронтендерами, когда нужно быстро заполнить макеты или прототипы содержимым. Это тестовый контент, который не должен нести никакого смысла, лишь показать наличие самого текста или продемонстрировать типографику в деле.
      </p>
    </div>
  </section>
</template>

<style scoped>
.hero {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  padding: 90px 32px 120px;
  overflow: hidden;
  background: linear-gradient(180deg, #1d3b34 0%, #0f2a24 100%);
}
.hero-bg {
  position: absolute;
  inset: 0;
  background:
    radial-gradient(1200px 500px at 50% -10%, rgba(134,174,170,0.35) 0%, transparent 60%),
    linear-gradient(180deg, #17352f 0%, #0c251f 100%);
}
.hero-content {
  position: relative;
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
}
.hero-brand { display: flex; flex-direction: column; align-items: center; gap: 16px; }
.hero-logo { color: #fff; display: flex; }
.hero-logo svg { width: 56px; height: 56px; }
.hero-sbr {
  font-size: 128px;
  font-weight: 600;
  color: #fff;
  line-height: 0.95;
}
.hero-title {
  font-size: 64px;
  font-weight: 400;
  color: #fff;
  line-height: 1.1;
}
.hero-actions {
  display: flex;
  gap: 24px;
  justify-content: center;
  flex-wrap: wrap;
  margin-top: 40px;
}
.pill-light {
  background: #fff;
  color: #000;
}
.pill-narrow { padding: 0 34px; }
.hero-text {
  color: #fff;
  font-size: 24px;
  line-height: 1.5;
  max-width: 921px;
  margin: 48px auto 0;
}
@media (max-width: 640px) {
  .hero { padding: 48px 20px 80px; }
  .hero-sbr { font-size: 80px; }
  .hero-title { font-size: 34px; }
  .hero-logo svg { width: 40px; height: 40px; }
  .pill { height: 50px; font-size: 22px; padding: 0 26px; }
  .hero-text { font-size: 17px; }
  .hero-actions { gap: 14px; margin-top: 28px; }
}
</style>