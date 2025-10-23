<template>
  <div class="p-6">
    <h1 class="text-2xl font-bold mb-4">Интеграция с WhatsApp</h1>
    <p class="mb-6 text-gray-700">
      Настройте подключение к WhatsApp для получения уведомлений и обработки заявок.
    </p>

    <Card>
      <template #title>Настройка WhatsApp</template>
      <template #content>
        <div class="flex flex-col gap-3">
          <div>
            <label for="phone" class="font-semibold">Номер телефона:</label>
            <InputText id="phone" v-model="phone" placeholder="+7 777 123 4567" class="w-full" />
          </div>

          <div>
            <label for="apiKey" class="font-semibold">API Key:</label>
            <InputText id="apiKey" v-model="apiKey" placeholder="Введите API ключ" class="w-full" />
          </div>

          <Button label="Сохранить" icon="pi pi-save" @click="save" />
        </div>
      </template>
    </Card>
  </div>
</template>

<script setup>
import { ref } from "vue";
import Card from "primevue/card";
import InputText from "primevue/inputtext";
import Button from "primevue/button";

const phone = ref("");
const apiKey = ref("");

const save = () => {
  alert(`Сохранены данные WhatsApp: ${phone.value}, ${apiKey.value}`);
};
</script>
