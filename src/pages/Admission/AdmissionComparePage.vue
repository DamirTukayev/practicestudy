<template>
  <div class="p-6">
    <h2 class="text-2xl font-bold mb-4">Сравнение программ обучения</h2>
    <p class="mb-4 text-gray-700">
      Здесь вы можете сравнить учебные программы по различным критериям: продолжительность обучения, стоимость, минимальный проходной балл и другие параметры.
    </p>

    <Card class="p-4 mb-6">
      <template #title>Выбор программ для сравнения</template>
      <template #content>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Dropdown
              v-model="selectedFirst"
              :options="majors"
              optionLabel="name"
              placeholder="Выберите первую программу"
              class="w-full"
          />
          <Dropdown
              v-model="selectedSecond"
              :options="majors"
              optionLabel="name"
              placeholder="Выберите вторую программу"
              class="w-full"
          />
        </div>

        <Button
            label="Сравнить"
            icon="pi pi-sliders-h"
            class="mt-4"
            :disabled="!selectedFirst || !selectedSecond"
            @click="comparePrograms"
        />
      </template>
    </Card>

    <div v-if="comparisonResult" class="grid grid-cols-1 md:grid-cols-2 gap-6">
      <Card class="p-3">
        <template #title>{{ comparisonResult.first.name }}</template>
        <template #content>
          <ul class="list-disc pl-4 space-y-1">
            <li><b>Описание:</b> {{ comparisonResult.first.description }}</li>
            <li><b>Стоимость:</b> {{ comparisonResult.first.cost }} тг/год</li>
            <li><b>Длительность:</b> {{ comparisonResult.first.duration }} лет</li>
            <li><b>Минимальный балл:</b> {{ comparisonResult.first.minScore }}</li>
            <li><b>Тип:</b> {{ comparisonResult.first.type }}</li>
          </ul>
        </template>
      </Card>

      <Card class="p-3">
        <template #title>{{ comparisonResult.second.name }}</template>
        <template #content>
          <ul class="list-disc pl-4 space-y-1">
            <li><b>Описание:</b> {{ comparisonResult.second.description }}</li>
            <li><b>Стоимость:</b> {{ comparisonResult.second.cost }} тг/год</li>
            <li><b>Длительность:</b> {{ comparisonResult.second.duration }} лет</li>
            <li><b>Минимальный балл:</b> {{ comparisonResult.second.minScore }}</li>
            <li><b>Тип:</b> {{ comparisonResult.second.type }}</li>
          </ul>
        </template>
      </Card>
    </div>

    <div v-else class="text-gray-500 italic mt-6">
      Выберите две программы и нажмите «Сравнить».
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from "vue"
import Card from "primevue/card"
import Button from "primevue/button"
import Dropdown from "primevue/dropdown"

interface Major {
  id: number
  name: string
  description: string
  cost: number
  duration: number
  minScore: number
  type: string
}

const majors = ref<Major[]>([
  { id: 1, name: "Информатика", description: "Программирование, анализ данных, ИИ", cost: 500000, duration: 4, minScore: 75, type: "Бюджет" },
  { id: 2, name: "Экономика", description: "Финансы, управление, маркетинг", cost: 450000, duration: 4, minScore: 65, type: "Платно" },
  { id: 3, name: "Медицина", description: "Клиническая подготовка, анатомия, фармакология", cost: 800000, duration: 6, minScore: 85, type: "Бюджет" },
  { id: 4, name: "Дизайн", description: "Графика, визуальные коммуникации", cost: 400000, duration: 4, minScore: 60, type: "Платно" },
])

const selectedFirst = ref<Major | null>(null)
const selectedSecond = ref<Major | null>(null)
const comparisonResult = ref<{ first: Major; second: Major } | null>(null)

function comparePrograms() {
  if (selectedFirst.value && selectedSecond.value) {
    comparisonResult.value = {
      first: selectedFirst.value,
      second: selectedSecond.value,
    }
  }
}
</script>

<style scoped>
ul li {
  line-height: 1.6;
}
</style>
