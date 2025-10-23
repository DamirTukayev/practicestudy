<template>
  <div class="p-6">
    <h2 class="text-2xl font-bold mb-4">Статистика по специальностям</h2>

    <DataTable
        :value="majors"
        paginator
        :rows="5"
        :rowsPerPageOptions="[5, 10, 20]"
        responsiveLayout="scroll"
        class="shadow-md rounded-lg"
    >
      <Column field="id" header="ID" sortable />
      <Column field="name" header="Название специальности" sortable />
      <Column field="faculty" header="Факультет" sortable />
      <Column field="applications" header="Количество заявок" sortable />
      <Column
          header="Действия"
          :body="(row) => actionTemplate(row)"
      />
    </DataTable>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, h } from "vue";
import { useRouter } from "vue-router";
import DataTable from "primevue/datatable";
import Column from "primevue/column";
import Button from "primevue/button";

const router = useRouter();

const majors = ref([
  { id: 1, name: "Информатика", faculty: "Факультет информационных технологий", applications: 120 },
  { id: 2, name: "Физика", faculty: "Факультет естественных наук", applications: 80 },
  { id: 3, name: "Экономика", faculty: "Факультет экономики и управления", applications: 95 },
  { id: 4, name: "Математика", faculty: "Факультет математики", applications: 60 },
]);

const actionTemplate = (row: any) =>
    h(
        Button,
        {
          label: "Подробнее",
          icon: "pi pi-search",
          class: "p-button-sm p-button-text",
          onClick: () => router.push(`/stats/majors/${row.id}`),
        },
        {}
    );
</script>

<style scoped>
.p-datatable {
  background: white;
}
</style>
