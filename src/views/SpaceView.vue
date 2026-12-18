<script setup>
import AppHero from '../components/AppHero.vue'
import CalendarCard from '../components/CalendarCard.vue'
import RoomCard from '../components/RoomCard.vue'

const rooms = [
  { name: 'Коворкинг ИРНИТУ', tag: 'Фото' },
  { name: 'Переговорная ИРНИТУ', tag: 'Фото' }
]

const invitations = [
  { title: 'Съёмки в первомайском', chips: ['10.00 - 12.00', 'Иванов И. В.', 'Фотограф'] },
  { title: 'Съёмки в первомайском', chips: ['10.00 - 12.00', 'Иванов И. В.', 'Фотограф'] }
]
</script>

<template>
  <div class="space">
    <AppHero />
    <div class="space-content container">
      <section class="space-main" aria-label="Бронирование помещений">
        <RoomCard v-for="(r, i) in rooms" :key="i" :name="r.name" :tag="r.tag" />
      </section>

      <aside class="space-side" aria-label="Календарь и приглашения">
        <CalendarCard />
        <section class="invites">
          <h2 class="invites-title">Автивные приглашения</h2>
          <div class="invite-card" v-for="(inv, i) in invitations" :key="i">
            <h3 class="invite-title">{{ inv.title }}</h3>
            <div class="invite-chips">
              <span v-for="(c, j) in inv.chips" :key="j" class="chip">{{ c }}</span>
            </div>
            <div class="invite-actions">
              <button class="btn btn-primary btn-lg" type="button">Подробнее</button>
              <button class="btn btn-secondary btn-lg" type="button">Отклонить</button>
            </div>
          </div>
        </section>
      </aside>
    </div>
  </div>
</template>

<style scoped>
.space-content {
  display: grid;
  grid-template-columns: 1fr 460px;
  gap: 32px;
  padding: 40px 56px 80px;
  max-width: 1920px;
}
.space-main {
  display: flex;
  flex-direction: column;
  gap: 20px;
}
.space-side { display: flex; flex-direction: column; gap: 28px; }
.invites-title {
  font-size: 20px;
  font-weight: 600;
  margin-bottom: 16px;
}
.invite-card {
  background: var(--surface);
  border-radius: 10px;
  padding: 20px;
  margin-bottom: 16px;
}
.invite-title { font-size: 16px; font-weight: 600; margin-bottom: 12px; }
.invite-chips { display: flex; gap: 8px; flex-wrap: wrap; margin-bottom: 16px; }
.invite-actions { display: flex; gap: 12px; }
.invite-actions .btn { min-width: 137px; }

@media (max-width: 1200px) {
  .space-content { grid-template-columns: 1fr; padding: 32px 24px 60px; }
  .space-side { order: -1; }
}
</style>