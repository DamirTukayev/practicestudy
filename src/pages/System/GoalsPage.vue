<template>
  <div class="p-6">
    <h1 class="text-2xl font-bold mb-4">Цели проекта</h1>
    <p class="mb-4 text-gray-700">
      Основная цель системы — обеспечить удобное взаимодействие пользователей с образовательными сервисами,
      упростить процесс подачи документов и сделать процесс поступления прозрачным и эффективным.
    </p>

    <Card>
      <template #title>Ключевые цели</template>
      <template #content>
        <ul class="list-disc pl-5 space-y-2">
          <li>Автоматизация обработки заявок</li>
          <li>Интеграция с внешними сервисами (Telegram, WhatsApp)</li>
          <li>Поддержка пользователей через чат и голосовые сообщения</li>
          <li>Повышение прозрачности статистики поступления</li>
        </ul>
      </template>
    </Card>
  </div>
</template>

<script setup>
import Card from "primevue/card";
</script>
