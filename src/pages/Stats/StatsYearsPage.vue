<template>
  <div class="p-6">
    <h2 class="text-2xl font-bold mb-4">Статистика за прошлые годы</h2>

    <DataTable
        :value="years"
        paginator
        :rows="5"
        :rowsPerPageOptions="[5, 10, 20]"
        responsiveLayout="scroll"
        class="shadow-md rounded-lg"
    >
      <Column field="year" header="Год" sortable />
      <Column field="applications" header="Количество заявок" sortable />
      <Column field="accepted" header="Поступившие" sortable />
      <Column field="competition" header="Конкурс (на место)" sortable />
      <Column
          header="Действия"
          :body="(row) => actionTemplate(row)"
      />
    </DataTable>
  </div>
</template>

<script setup lang="ts">
import { ref, h } from "vue"
import { useRouter } from "vue-router"
import DataTable from "primevue/datatable"
import Column from "primevue/column"
import Button from "primevue/button"

const router = useRouter()

// Пример данных (можно позже подгружать из API)
const years = ref([
  { year: 2024, applications: 430, accepted: 120, competition: "3.6" },
  { year: 2023, applications: 410, accepted: 110, competition: "3.7" },
  { year: 2022, applications: 390, accepted: 100, competition: "3.9" },
  { year: 2021, applications: 370, accepted: 95, competition: "3.8" },
])

// Шаблон кнопки "Подробнее"
const actionTemplate = (row: any) =>
    h(
        Button,
        {
          label: "Подробнее",
          icon: "pi pi-search",
          class: "p-button-sm p-button-text",
          onClick: () => router.push(`/stats/years/${row.year}`),
        },
        {}
    )
</script>

<style scoped>
.p-datatable {
  background: white;
}
</style>
