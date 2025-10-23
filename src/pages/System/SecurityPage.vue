<template>
  <div class="p-6">
    <h1 class="text-2xl font-bold mb-4">Безопасность</h1>
    <p class="mb-4 text-gray-700">
      Безопасность данных пользователей является одним из приоритетных направлений при разработке системы.
    </p>

    <Card>
      <template #title>Меры безопасности</template>
      <template #content>
        <ul class="list-disc pl-5 space-y-2">
          <li>Использование JWT-аутентификации и шифрования</li>
          <li>Разграничение прав доступа для разных ролей</li>
          <li>Регулярные проверки на уязвимости</li>
          <li>Резервное копирование и мониторинг активности</li>
        </ul>
      </template>
    </Card>
  </div>
</template>

<script setup>
import Card from "primevue/card";
</script>
