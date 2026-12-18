<script setup>
defineProps({
  name: { type: String, required: true },
  tag: { type: String, default: 'Фото' }
})

const slots = [
  { t: '08.00 - 09.00', on: false },
  { t: '09.00 - 10.00', on: false },
  { t: '10.00 - 11.00', on: true },
  { t: '11.00 - 12.00', on: true },
  { t: '12.00 - 13.00', on: false },
  { t: '13.00 - 14.00', on: true },
  { t: '14.00 - 15.00', on: false },
  { t: '15.00 - 16.00', on: false },
  { t: '16.00 - 17.00', on: false },
  { t: '17.00 - 18.00', on: false },
  { t: '18.00 - 19.00', on: false },
  { t: '19.00 - 20.00', on: false }
]
</script>

<template>
  <article class="room">
    <div class="room-photo">
      <span class="room-img"></span>
      <span class="room-tag">{{ tag }}</span>
    </div>
    <div class="room-body">
      <h3 class="room-name">{{ name }}</h3>
      <div class="room-slots">
        <button
          v-for="(s, i) in slots"
          :key="i"
          class="slot"
          :class="{ on: s.on }"
          type="button"
        >{{ s.t }}</button>
      </div>
      <div class="room-actions">
        <button class="btn btn-primary btn-lg" type="button">Забронировать</button>
        <button class="btn btn-secondary btn-lg" type="button">Подробнее</button>
      </div>
    </div>
  </article>
</template>

<style scoped>
.room {
  display: flex;
  gap: 24px;
  background: var(--surface);
  border-radius: 10px;
  padding: 16px;
  align-items: flex-start;
}
.room-photo {
  position: relative;
  width: 300px;
  height: 220px;
  flex-shrink: 0;
  border-radius: 10px;
  overflow: hidden;
}
.room-img {
  position: absolute;
  inset: 0;
  background:
    linear-gradient(160deg, rgba(23,53,47,0.2), rgba(23,53,47,0.55)),
    repeating-linear-gradient(120deg, #9dbeb8 0 40px, #7ba39c 40px 80px),
    linear-gradient(135deg, #6f9b93, #4a7169);
}
.room-tag {
  position: absolute;
  left: 10px;
  top: 10px;
  background: #fff;
  color: #000;
  border-radius: 6px;
  padding: 4px 12px;
  font-size: 14px;
}
.room-name {
  font-size: 20px;
  font-weight: 600;
  margin-bottom: 16px;
}
.room-slots {
  display: grid;
  grid-template-columns: repeat(6, 1fr);
  gap: 8px;
  margin-bottom: 16px;
}
.slot {
  height: 34px;
  border: none;
  border-radius: 6px;
  background: #e4e7e2;
  color: #000;
  font-size: 12px;
  font-weight: 600;
}
.slot:hover { background: #d7dcd5; }
.slot.on {
  background: var(--green-dark);
  color: #fff;
}
.room-actions { display: flex; gap: 12px; }
.room-actions .btn { min-width: 184px; }
@media (max-width: 900px) {
  .room { flex-direction: column; }
  .room-photo { width: 100%; height: 200px; }
  .room-slots { grid-template-columns: repeat(3, 1fr); }
}
</style>