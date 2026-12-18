<script setup>
import { useRouter } from 'vue-router'
import AppNav from './AppNav.vue'

const router = useRouter()
</script>

<!--
  Герой по макету Figma «Redesign» (СБР — Сервис бронирования ресурсов).
  Фон — тёмно-изумрудный интерьер переговорной, нарисованный CSS (потолок, светильник,
  стол, окна, стены), поверх — СБР, кнопки и рыбатекст. Внизу — навигация.
-->
<template>
  <section class="hero">
    <!-- CSS-интерьер переговорной -->
    <div class="interior" aria-hidden="true">
      <div class="wall"></div>
      <div class="window"></div>
      <div class="plant"></div>
      <div class="table"></div>
      <div class="rug"></div>
      <div class="lamp-ring"></div>
    </div>
    <div class="hero-dim"></div>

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
/* CSS-интерьер */
.interior { position: absolute; inset: 0; }
.wall {
  position: absolute; inset: 0;
  background: linear-gradient(160deg, #12342b 0%, #0c2a23 55%, #09221c 100%);
}
.window {
  position: absolute;
  left: 8%; top: 16%; bottom: 12%; width: 18%;
  background: linear-gradient(160deg, #d8ece6 0%, #9fc9bf 60%, #7fb0a4 100%);
  opacity: 0.85;
  border-radius: 6px;
  box-shadow: inset 0 0 60px rgba(255,255,255,0.35);
}
.plant {
  position: absolute;
  left: 6.5%; bottom: 10%; width: 60px; height: 120px;
  background: radial-gradient(circle at 50% 20%, #3d6b5a, #1d453b);
  border-radius: 50% 50% 10% 10% / 60% 60% 10% 10%;
}
.table {
  position: absolute;
  left: 16%; right: 12%; top: 48%; height: 34px;
  background: linear-gradient(180deg, #1b3a32, #102d26);
  transform: perspective(500px) rotateX(18deg);
}
.rug {
  position: absolute;
  left: 22%; right: 18%; top: 56%; bottom: 6%;
  background:
    radial-gradient(circle at 30% 40%, rgba(134,174,170,0.22), transparent 40%),
    radial-gradient(circle at 70% 60%, rgba(255,255,255,0.08), transparent 45%),
    #155045;
  border-radius: 40% 40% 30% 30% / 20% 20% 10% 10%;
}
.lamp-ring {
  position: absolute;
  left: 50%; top: 8%;
  width: 300px; height: 54px;
  transform: translateX(-50%);
  border: 10px solid #cfe9e0;
  border-radius: 50%;
  box-shadow: 0 0 40px rgba(180, 230, 215, 0.5);
  clip-path: inset(0 0 30% 0);
  opacity: 0.55;
}
.hero-dim {
  position: absolute; inset: 0;
  background:
    radial-gradient(1000px 480px at 50% 24%, rgba(12,32,26,0.25) 0%, transparent 62%),
    linear-gradient(180deg, rgba(8,24,19,0.55) 0%, rgba(8,22,18,0.45) 45%, rgba(6,18,15,0.92) 100%);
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