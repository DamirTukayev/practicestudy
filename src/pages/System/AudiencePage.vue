<template>
  <div class="p-6">
    <h1 class="text-2xl font-bold mb-4">Целевая аудитория</h1>
    <p class="mb-4 text-gray-700">
      Система ориентирована на широкий круг пользователей, участвующих в образовательных процессах и поступлении.
    </p>

    <Card>
      <template #title>Основные группы пользователей</template>
      <template #content>
        <ul class="list-disc pl-5 space-y-2">
          <li>Абитуриенты и их родители</li>
          <li>Сотрудники приёмных комиссий</li>
          <li>Администраторы образовательных учреждений</li>
          <li>Интеграторы и разработчики</li>
        </ul>
      </template>
    </Card>
  </div>
</template>

<script setup>
import Card from "primevue/card";
</script>
