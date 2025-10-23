<template>
  <div class="p-6">
    <h1 class="text-2xl font-bold mb-4">Производительность</h1>
    <p class="mb-4 text-gray-700">
      Система оптимизирована для работы с большим количеством данных и пользователей в реальном времени.
    </p>

    <Card>
      <template #title>Особенности производительности</template>
      <template #content>
        <ul class="list-disc pl-5 space-y-2">
          <li>Использование кэширования и оптимизации запросов</li>
          <li>Поддержка асинхронных операций</li>
          <li>Адаптивный интерфейс без задержек</li>
          <li>Скалируемая архитектура с возможностью горизонтального расширения</li>
        </ul>
      </template>
    </Card>
  </div>
</template>

<script setup>
import Card from "primevue/card";
</script>
