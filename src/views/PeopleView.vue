<script setup>
import AppHero from '../components/AppHero.vue'
import CalendarCard from '../components/CalendarCard.vue'
import PersonCard from '../components/PersonCard.vue'

const people = [
  { name: 'Иван Иванов', initials: 'ИИ' },
  { name: 'Анастасия Ремогузина', initials: 'АР' },
  { name: 'Иван Иванов', initials: 'ИИ' },
  { name: 'Анастасия Ремогузина', initials: 'АР' },
  { name: 'Иван Иванов', initials: 'ИИ' },
  { name: 'Анастасия Ремогузина', initials: 'АР' },
  { name: 'Иван Иванов', initials: 'ИИ' },
  { name: 'Анастасия Ремогузина', initials: 'АР' }
]

const invitations = [
  { title: 'Съёмки в первомайском', chips: ['10.00 - 12.00', 'Иванов И. В.', 'Фотограф'] },
  { title: 'Съёмки в первомайском', chips: ['10.00 - 12.00', 'Иванов И. В.', 'Фотограф'] }
]
</script>

<template>
  <div class="people">
    <AppHero />
    <div class="people-content container">
      <section class="people-main" aria-label="Список людей">
        <div class="toolbar">
          <div class="search-field">
            <svg class="search-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <circle cx="11" cy="11" r="7" stroke="#555" stroke-width="1.6"/>
              <path d="m20 20-3.2-3.2" stroke="#555" stroke-width="1.6"/>
            </svg>
            <span class="search-placeholder">Поиск</span>
          </div>

          <div class="sort-field">
            <svg class="sort-icon" width="16" height="16" viewBox="0 0 24 24" fill="#000">
              <path d="M3 5h18v2H3zM6 11h12v2H6zM9 17h6v2H9z"/>
            </svg>
            <span>По алфавиту</span>
            <svg class="chev" width="16" height="16" viewBox="0 0 24 24" fill="#7E7E7E">
              <path d="m6 9 6 6 6-6H6z"/>
            </svg>
          </div>

          <button class="btn-add" type="button">
            Добавить
            <span class="plus">+</span>
          </button>
        </div>

        <div class="person-grid">
          <PersonCard
            v-for="(p, i) in people"
            :key="i"
            :name="p.name"
            :initials="p.initials"
          />
        </div>
      </section>

      <aside class="people-side" aria-label="Календарь и приглашения">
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
.people-content {
  display: grid;
  grid-template-columns: 1fr 460px;
  gap: 32px;
  padding: 40px 56px 80px;
  max-width: 1920px;
}
.toolbar {
  display: flex;
  align-items: center;
  gap: 16px;
  margin-bottom: 28px;
  flex-wrap: wrap;
}
.search-field, .sort-field {
  display: flex;
  align-items: center;
  gap: 10px;
  background: var(--surface);
  border-radius: 10px;
  height: 43px;
  padding: 0 14px;
}
.search-field { width: 233px; }
.sort-field { width: 233px; }
.search-placeholder { color: var(--muted-2); font-size: 14px; }
.sort-field span { font-size: 14px; }
.sort-field .chev { margin-left: auto; }
.btn-add {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  height: 43px;
  padding: 0 18px;
  border: none;
  background: var(--surface);
  border-radius: 10px;
  font-size: 14px;
  font-weight: 400;
  margin-left: auto;
}
.plus { font-size: 18px; line-height: 1; }
.person-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
}
.people-side { display: flex; flex-direction: column; gap: 28px; }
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
  .people-content { grid-template-columns: 1fr; padding: 32px 24px 60px; }
  .people-side { order: -1; }
}
@media (max-width: 760px) {
  .person-grid { grid-template-columns: 1fr; }
  .btn-add { margin-left: 0; }
}
</style>