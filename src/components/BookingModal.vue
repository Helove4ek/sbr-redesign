<script setup>
import { ref, watch } from 'vue'

const props = defineProps({
  show: { type: Boolean, default: false },
  title: { type: String, default: 'Новое мероприятие' }
})

const emit = defineEmits(['close'])

const name = ref('')
const comment = ref('')

const timeSlots = [
  '08.00 - 09.00', '09.00 - 10.00', '10.00 - 11.00',
  '11.00 - 12.00', '12.00 - 13.00', '13.00 - 14.00',
  '14.00 - 15.00', '15.00 - 16.00', '16.00 - 17.00',
  '17.00 - 18.00', '18.00 - 19.00', '19.00 - 20.00'
]
const selectedTime = ref('10.00 - 11.00')

const responsible = ref(['Иван Иванов', 'Елена Иванова'])

watch(() => props.show, (v) => {
  if (v) {
    name.value = ''
    comment.value = ''
    selectedTime.value = '10.00 - 11.00'
    responsible.value = ['Иван Иванов', 'Елена Иванова']
  }
})

function close() {
  emit('close')
}
</script>

<template>
  <Teleport to="body">
    <Transition name="modal">
      <div v-if="show" class="overlay" @click.self="close">
        <div class="modal" role="dialog" aria-modal="true" :aria-label="title">
          <h2 class="modal-title">{{ title }}</h2>

          <label class="field">
            <span class="field-label">Название</span>
            <input v-model="name" class="field-input" placeholder="Введите название мероприятия"
              :class="{ filled: name }" />
          </label>

          <div class="field">
            <span class="field-label">Выберите время мероприятия</span>
            <div class="time-grid">
              <button
                v-for="t in timeSlots"
                :key="t"
                class="time-slot"
                :class="{ on: selectedTime === t }"
                type="button"
                @click="selectedTime = t"
              >{{ t }}</button>
            </div>
          </div>

          <div class="field">
            <span class="field-label">Ответственные лица</span>
            <div class="responsibles">
              <span v-for="(r, i) in responsible" :key="i" class="resp-chip">{{ r }}</span>
              <button class="add-resp" type="button" aria-label="Добавить ответственное лицо">+</button>
            </div>
            <span class="field-underline"></span>
          </div>

          <div class="field">
            <span class="field-label">Дополнительная информация</span>
            <input v-model="comment" class="field-input" placeholder="Добавить комментарий" />
          </div>

          <div class="modal-actions">
            <button class="btn btn-primary btn-lg btn-submit" type="button" @click="close">Забронировать</button>
            <button class="btn btn-secondary btn-lg" type="button" @click="close">Отмена</button>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.45);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px;
  z-index: 100;
}
.modal {
  width: 482px;
  max-width: 100%;
  max-height: 90vh;
  overflow: auto;
  background: var(--surface);
  border-radius: 14px;
  padding: 28px 30px;
}
.modal-title { font-size: 28px; font-weight: 700; margin-bottom: 20px; }
.field { margin-bottom: 18px; }
.field-label { font-size: 14px; font-weight: 700; display: block; margin-bottom: 8px; }
.field-input {
  width: 100%;
  border: none;
  border-bottom: 1px solid #888;
  background: transparent;
  font-size: 14px;
  padding: 6px 2px;
}
.field-input.filled, .field-input:focus { border-bottom-color: var(--green-dark); outline: none; }
.time-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 10px;
}
.time-slot {
  height: 38px;
  border: none;
  border-radius: 6px;
  background: #e4e7e2;
  color: #000;
  font-size: 13px;
  font-weight: 600;
}
.time-slot:hover { background: #d7dcd5; }
.time-slot.on { background: var(--green-dark); color: #fff; }
.responsibles { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; padding-bottom: 8px; }
.resp-chip {
  background: #86aeaa;
  color: #fff;
  border-radius: 5px;
  padding: 5px 12px;
  font-size: 14px;
  font-weight: 700;
}
.add-resp {
  width: 28px;
  height: 28px;
  border: none;
  border-radius: 50%;
  background: none;
  color: #000;
  font-size: 22px;
  line-height: 1;
}
.field-underline { display: block; height: 1px; background: #888; }
.modal-actions { display: flex; gap: 12px; margin-top: 24px; }
.modal-actions .btn-submit { flex: 1; }

.modal-enter-active, .modal-leave-active { transition: opacity 0.2s ease; }
.modal-enter-from, .modal-leave-to { opacity: 0; }
.modal-enter-active .modal { transition: transform 0.2s ease; }
.modal-leave-active .modal { transition: transform 0.15s ease; }
.modal-enter-from .modal, .modal-leave-to .modal { transform: translateY(16px) scale(0.98); }
</style>