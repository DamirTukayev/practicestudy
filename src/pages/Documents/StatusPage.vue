<template>
  <div class="status-page">
    <h2>Проверка статуса заявки</h2>

    <p class="description">
      Введите номер вашей заявки, чтобы узнать текущий статус обработки.
    </p>

    <form @submit.prevent="checkStatus" class="status-form">
      <div class="p-field">
        <label for="applicationId" style="margin-right: 15px">Номер заявки</label>
        <InputText
            id="applicationId"
            v-model="applicationId"
            placeholder="Например, 2025-00123"
            required
        />
      </div>

      <Button
          label="Проверить"
          icon="pi pi-search"
          type="submit"
          :disabled="loading"
      />

      <div v-if="status" class="status-result">
        <h3>Статус: <span :class="statusClass">{{ status }}</span></h3>
      </div>
    </form>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from "vue"
import InputText from "primevue/inputtext"
import Button from "primevue/button"

const applicationId = ref("")
const status = ref("")
const loading = ref(false)

const checkStatus = () => {
  if (!applicationId.value.trim()) return
  loading.value = true
  status.value = ""

  // Эмуляция запроса на сервер
  setTimeout(() => {
    const mockStatuses = ["На рассмотрении", "Одобрено", "Отклонено"]
    status.value = mockStatuses[Math.floor(Math.random() * mockStatuses.length)]
    loading.value = false
  }, 1000)
}

const statusClass = computed(() => {
  switch (status.value) {
    case "Одобрено":
      return "approved"
    case "Отклонено":
      return "rejected"
    default:
      return "pending"
  }
})
</script>

<style scoped>
.status-page {
  max-width: 500px;
  margin: 40px auto;
  padding: 24px;
  background: white;
  border-radius: 12px;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
}
.description {
  margin-bottom: 16px;
  color: #555;
}
.status-form {
  display: flex;
  flex-direction: column;
  gap: 16px;
}
.status-result {
  margin-top: 20px;
}
.status-result span {
  font-weight: bold;
}
.approved {
  color: #16a34a;
}
.rejected {
  color: #dc2626;
}
.pending {
  color: #2563eb;
}
</style>
