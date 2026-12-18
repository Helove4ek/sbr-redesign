<script setup>
import AppHero from '../components/AppHero.vue'
import BookingModal from '../components/BookingModal.vue'
import { ref } from 'vue'

const modalOpen = ref(false)

const equipment = [
  { name: 'Проектор Epson EB-2250U', inv: '0001', status: 'Свободен' },
  { name: 'Ноутбук HP EliteBook 840', inv: '0002', status: 'Занят' },
  { name: 'Микрофон Shure SM58', inv: '0003', status: 'Свободен' },
  { name: 'Камера Sony A7 III', inv: '0004', status: 'Свободен' },
  { name: 'Стабилизатор DJI RS3', inv: '0005', status: 'Занят' }
]
</script>

<template>
  <div class="equip">
    <AppHero />
    <div class="equip-content container">
      <div class="equip-head">
        <h1 class="equip-title">Аппаратура</h1>
        <button class="btn btn-primary btn-lg" type="button" @click="modalOpen = true">Забронировать</button>
      </div>

      <div class="equip-grid">
        <article v-for="(e, i) in equipment" :key="i" class="equip-card">
          <div class="equip-photo"></div>
          <div class="equip-info">
            <h3 class="equip-name">{{ e.name }}</h3>
            <span class="equip-inv">Инв. № {{ e.inv }}</span>
            <span class="equip-status" :class="e.status === 'Свободен' ? 'free' : 'busy'">{{ e.status }}</span>
          </div>
          <button class="btn btn-secondary btn-lg" type="button" @click="modalOpen = true">Подробнее</button>
        </article>
      </div>
    </div>

    <BookingModal :show="modalOpen" @close="modalOpen = false" />
  </div>
</template>

<style scoped>
.equip-content {
  padding: 40px 56px 80px;
  max-width: 1920px;
}
.equip-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 28px;
}
.equip-title { font-size: 36px; font-weight: 700; }
.equip-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
  gap: 20px;
}
.equip-card {
  background: var(--surface);
  border-radius: 10px;
  padding: 16px;
  display: flex;
  gap: 16px;
  align-items: center;
}
.equip-photo {
  width: 70px;
  height: 70px;
  border-radius: 10px;
  flex-shrink: 0;
  background: linear-gradient(140deg, #a8cfc9, #6f9b93);
}
.equip-info { flex: 1; display: flex; flex-direction: column; gap: 4px; }
.equip-name { font-size: 16px; font-weight: 600; }
.equip-inv { font-size: 13px; color: var(--muted); }
.equip-status { font-size: 13px; font-weight: 700; }
.equip-status.free { color: var(--green-dark); }
.equip-status.busy { color: var(--red); }
</style>