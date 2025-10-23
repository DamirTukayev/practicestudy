<template>
  <div class="p-4">
    <h2 class="text-2xl font-bold mb-4 flex items-center gap-2">
      <i class="pi pi-list text-blue-500"></i>
      Заявки
    </h2>

    <div v-if="loading" class="text-gray-500">Загрузка заявок...</div>

    <DataTable
        v-else
        :value="applications"
        paginator
        rows="10"
        :rowsPerPageOptions="[5, 10, 20]"
        responsiveLayout="scroll"
        class="shadow-md rounded-lg"
    >
      <Column field="id" header="ID" sortable></Column>
      <Column field="name" header="Имя клиента" sortable></Column>
      <Column field="email" header="Email" sortable></Column>
      <Column field="status" header="Статус" sortable></Column>
      <Column
          header="Действия"
          bodyStyle="text-align:center"
          :body="actionTemplate"
      ></Column>
    </DataTable>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import DataTable from "primevue/datatable";
import Column from "primevue/column";
import { useRouter } from "vue-router";

const router = useRouter();
const loading = ref(true);
const applications = ref([]);

onMounted(async () => {
  // Здесь можно заменить фейковые данные на запрос к API
  await new Promise((r) => setTimeout(r, 1000));
  applications.value = [
    { id: 1, name: "Иван Иванов", email: "ivan@example.com", status: "В обработке" },
    { id: 2, name: "Анна Петрова", email: "anna@example.com", status: "Завершено" },
    { id: 3, name: "Болат Сейсен", email: "bolat@example.com", status: "Отклонено" },
  ];
  loading.value = false;
});

const actionTemplate = (rowData) =>
    h(
        "button",
        {
          class: "p-button p-button-sm p-button-rounded p-button-info",
          onClick: () => router.push(`/stats/applications/${rowData.id}`),
        },
        [h("i", { class: "pi pi-eye" })]
    );
</script>

<style scoped>
.p-button {
  margin: 0 4px;
}
</style>
