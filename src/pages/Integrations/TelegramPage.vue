<template>
  <div class="p-6">
    <h1 class="text-2xl font-bold mb-4">Интеграция с Telegram</h1>
    <p class="mb-6 text-gray-700">
      Здесь вы можете подключить Telegram-бота для уведомлений, заявок и сообщений.
    </p>

    <Card>
      <template #title>Настройка Telegram</template>
      <template #content>
        <div class="flex flex-col gap-3">
          <div>
            <label for="token" class="font-semibold">API Token:</label>
            <InputText id="token" v-model="token" placeholder="Введите токен бота" class="w-full" />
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

const token = ref("");

const save = () => {
  alert(`Сохранен Telegram токен: ${token.value}`);
};
</script>
