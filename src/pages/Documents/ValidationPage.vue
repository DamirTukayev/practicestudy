<template>
  <div class="validation-page">
    <h2>Валидация документов</h2>
    <p class="description">
      Загрузите документ для проверки его структуры и корректности данных.
    </p>

    <div class="upload-section">
      <FileUpload
          mode="basic"
          name="file"
          :auto="false"
          choose-label="Выбрать файл"
          @select="onFileSelect"
      />
    </div>

    <Button
        label="Проверить документ"
        icon="pi pi-check"
        :disabled="!selectedFile || loading"
        @click="validateFile"
        class="mt-3"
    />

    <div v-if="validationResult" class="result-box">
      <h3>Результат проверки:</h3>
      <p :class="resultClass">{{ validationResult }}</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from "vue"
import FileUpload from "primevue/fileupload"
import Button from "primevue/button"

const selectedFile = ref<File | null>(null)
const loading = ref(false)
const validationResult = ref<string>("")

const onFileSelect = (event: any) => {
  selectedFile.value = event.files?.[0] || null
  validationResult.value = ""
}

const validateFile = () => {
  if (!selectedFile.value) return
  loading.value = true
  validationResult.value = ""

  // Эмуляция запроса на сервер для проверки
  setTimeout(() => {
    const mockResults = [
      "Документ успешно проверен ✅",
      "Ошибка в формате документа ❌",
      "Файл повреждён ⚠️",
    ]
    validationResult.value =
        mockResults[Math.floor(Math.random() * mockResults.length)]
    loading.value = false
  }, 1500)
}

const resultClass = computed(() => {
  if (validationResult.value.includes("успешно")) return "success"
  if (validationResult.value.includes("Ошибка")) return "error"
  if (validationResult.value.includes("повреждён")) return "warning"
  return ""
})
</script>

<style scoped>
.validation-page {
  max-width: 600px;
  margin: 40px auto;
  padding: 24px;
  background: white;
  border-radius: 12px;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.08);
}

.description {
  margin-bottom: 20px;
  color: #555;
}

.upload-section {
  margin-bottom: 16px;
}

.result-box {
  margin-top: 24px;
  padding: 16px;
  border-radius: 8px;
  background: #f9fafb;
  border: 1px solid #e5e7eb;
}

.success {
  color: #16a34a;
  font-weight: 600;
}
.error {
  color: #dc2626;
  font-weight: 600;
}
.warning {
  color: #eab308;
  font-weight: 600;
}
</style>
