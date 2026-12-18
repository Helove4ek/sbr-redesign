<script setup>
import { computed } from 'vue'

const props = defineProps({
  month: { type: String, default: 'Декабрь 2023' }
})

const days = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс']

// Сетка календаря по макету: 27..30 ноября, декабрь 1..31, 1..7 января
const cells = [
  { d: '27', cls: 'dim' }, { d: '28', cls: 'dim' }, { d: '29', cls: 'dim' }, { d: '30', cls: 'dim' },
  { d: '1', cls: '' }, { d: '2', cls: 'weekend' }, { d: '3', cls: 'weekend' },
  { d: '4', cls: '' }, { d: '5', cls: '' }, { d: '6', cls: '' }, { d: '7', cls: '' },
  { d: '8', cls: '' }, { d: '9', cls: 'weekend' }, { d: '10', cls: 'weekend' },
  { d: '11', cls: '' }, { d: '12', cls: '' }, { d: '13', cls: 'today' }, { d: '14', cls: '' },
  { d: '15', cls: '' }, { d: '16', cls: 'weekend' }, { d: '17', cls: 'weekend' },
  { d: '18', cls: '' }, { d: '19', cls: '' }, { d: '20', cls: '' }, { d: '21', cls: '' },
  { d: '22', cls: '' }, { d: '23', cls: 'weekend' }, { d: '24', cls: 'weekend' },
  { d: '25', cls: '' }, { d: '26', cls: '' }, { d: '27', cls: '' }, { d: '28', cls: '' },
  { d: '29', cls: '' }, { d: '30', cls: 'weekend' }, { d: '31', cls: 'weekend' },
  { d: '1', cls: 'dim' }, { d: '2', cls: 'dim' }, { d: '3', cls: 'dim' }, { d: '4', cls: 'dim' },
  { d: '5', cls: 'dim' }, { d: '6', cls: 'dim-we' }, { d: '7', cls: 'dim-we' }
]
</script>

<template>
  <div class="calendar">
    <div class="cal-head">
      <span class="cal-month">{{ month }}</span>
      <button class="cal-nav" type="button" aria-label="Следующий месяц">›</button>
    </div>
    <div class="cal-grid">
      <span v-for="d in days" :key="'h' + d" class="cal-day-title">{{ d }}</span>
      <span
        v-for="(c, i) in cells"
        :key="'c' + i"
        class="cal-cell"
        :class="c.cls"
      >{{ c.d }}</span>
    </div>
  </div>
</template>

<style scoped>
.calendar {
  background: var(--surface);
  border-radius: 10px;
  padding: 20px 20px 18px;
}
.cal-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 14px;
}
.cal-month {
  font-size: 20px;
  font-weight: 700;
}
.cal-nav {
  border: none;
  background: none;
  font-size: 28px;
  line-height: 1;
  color: var(--ink);
  padding: 0 8px;
}
.cal-grid {
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  gap: 2px;
  text-align: center;
}
.cal-day-title {
  font-size: 12px;
  color: var(--green-deep);
  padding: 4px 0;
  font-weight: 400;
}
.cal-cell {
  font-size: 16px;
  line-height: 38px;
  height: 38px;
  color: var(--ink);
}
.cal-cell.dim { color: var(--muted); }
.cal-cell.weekend { color: var(--red); }
.cal-cell.dim-we { color: var(--red-soft); }
.cal-cell.today {
  background: var(--green-dark);
  color: #fff;
  border-radius: 50%;
  font-weight: 600;
}
</style>