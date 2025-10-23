<template>
  <div class="p-6">
    <h2 class="text-2xl font-bold mb-4">Подбор специальности</h2>
    <p class="mb-4 text-gray-700">
      На этой странице вы можете подобрать подходящую специальность, указав свои интересы,
      результаты экзаменов и предпочтения.
    </p>

    <Card class="p-4 mb-6">
      <template #title>Фильтр по параметрам</template>
      <template #content>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label class="font-medium">Интересы</label>
            <InputText v-model="interests" placeholder="Например: программирование, медицина" class="w-full" />
          </div>
          <div>
            <label class="font-medium">Средний балл</label>
            <InputNumber v-model="averageScore" mode="decimal" minFractionDigits="1" class="w-full" />
          </div>
          <div>
            <label class="font-medium">Тип обучения</label>
            <Dropdown v-model="studyType" :options="studyOptions" optionLabel="label" placeholder="Выберите тип" class="w-full" />
          </div>
        </div>

        <Button label="Подобрать" icon="pi pi-search" class="mt-4" @click="filterMajors" />
      </template>
    </Card>

    <div v-if="filteredMajors.length" class="space-y-3">
      <h3 class="text-xl font-semibold mb-2">Подходящие специальности:</h3>
      <Card v-for="major in filteredMajors" :key="major.id" class="p-3">
        <template #title>{{ major.name }}</template>
        <template #content>
          <p><b>Описание:</b> {{ major.description }}</p>
          <p><b>Минимальный балл:</b> {{ major.minScore }}</p>
          <p><b>Тип обучения:</b> {{ major.type }}</p>
        </template>
      </Card>
    </div>

    <div v-else class="text-gray-500 italic mt-6">
      Укажите параметры и нажмите «Подобрать».
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from "vue"
import Card from "primevue/card"
import Button from "primevue/button"
import Dropdown from "primevue/dropdown"
import InputText from "primevue/inputtext"
import InputNumber from "primevue/inputnumber"

interface Major {
  id: number
  name: string
  description: string
  minScore: number
  type: string
}

const interests = ref("")
const averageScore = ref<number | null>(null)
const studyType = ref()
const studyOptions = [
  { label: "Бюджет", value: "Бюджет" },
  { label: "Платно", value: "Платно" },
]

const majors = ref<Major[]>([
  { id: 1, name: "Информатика", description: "Обучение программированию и анализу данных", minScore: 75, type: "Бюджет" },
  { id: 2, name: "Экономика", description: "Изучение финансов и управления бизнесом", minScore: 65, type: "Платно" },
  { id: 3, name: "Медицина", description: "Подготовка специалистов в области здравоохранения", minScore: 85, type: "Бюджет" },
])

const filteredMajors = ref<Major[]>([])

function filterMajors() {
  filteredMajors.value = majors.value.filter((m) => {
    const interestMatch = interests.value ? m.name.toLowerCase().includes(interests.value.toLowerCase()) : true
    const scoreMatch = averageScore.value ? averageScore.value >= m.minScore : true
    const typeMatch = studyType.value ? m.type === studyType.value : true
    return interestMatch && scoreMatch && typeMatch
  })
}
</script>
