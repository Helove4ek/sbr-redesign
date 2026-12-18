<script setup>
defineProps({
  name: { type: String, required: true },
  text: { type: String, default: 'Высококачественная видеосъёмка и аэросъёмка: доступные цены, профессиональное оборудование и опытные специалисты' },
  initials: { type: String, default: 'ИИ' }
})
</script>

<template>
  <article class="person">
    <div class="person-photo">
      <span class="photo-placeholder" :data-initials="initials"></span>
      <span class="person-tag">Фотограф</span>
    </div>
    <div class="person-body">
      <h3 class="person-name">{{ name }}</h3>
      <p class="person-text">{{ text }}</p>
      <div class="person-actions">
        <button class="btn btn-primary btn-lg" type="button">Пригласить</button>
        <button class="btn btn-secondary btn-lg" type="button">Подробнее</button>
      </div>
    </div>
  </article>
</template>

<style scoped>
.person {
  display: flex;
  gap: 24px;
  background: var(--surface);
  border-radius: 10px;
  padding: 16px;
  align-items: flex-start;
}
.person-photo {
  position: relative;
  width: 166px;
  height: 166px;
  flex-shrink: 0;
  border-radius: 10px;
  overflow: hidden;
}
.photo-placeholder {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 100%;
  background: linear-gradient(140deg, #c8d8d5 0%, #8fb5b0 60%, #5f8f87 100%);
  color: rgba(0,0,0,0.35);
  font-size: 52px;
  font-weight: 700;
}
.photo-placeholder::after {
  content: attr(data-initials);
}
.person-tag {
  position: absolute;
  left: 10px;
  bottom: 10px;
  background: var(--surface);
  color: var(--ink);
  border-radius: 28px;
  padding: 3px 14px;
  font-size: 10px;
  font-weight: 600;
}
.person-body { flex: 1; display: flex; flex-direction: column; }
.person-name {
  font-size: 24px;
  font-weight: 600;
  margin-bottom: 8px;
}
.person-text {
  font-size: 14px;
  color: var(--ink);
  max-width: 378px;
  margin-bottom: auto;
}
.person-actions {
  display: flex;
  gap: 12px;
  margin-top: 12px;
}
.person-actions .btn { min-width: 184px; }
@media (max-width: 600px) {
  .person { flex-direction: column; }
  .person-photo { width: 100%; height: 220px; }
  .person-actions { flex-direction: column; }
}
</style>