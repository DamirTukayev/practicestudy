<template>
  <div class="p-6">
    <h2 class="text-2xl font-bold mb-4">Правила поступления</h2>

    <Card class="mb-4">
      <template #title>Общие положения</template>
      <template #content>
        <p class="mb-2">
          Поступление осуществляется в соответствии с действующим законодательством и внутренними
          нормативами учебного заведения. Абитуриенты имеют право подать документы как на бюджетной,
          так и на платной основе.
        </p>
        <ul class="list-disc pl-5 space-y-1">
          <li>Подать документы можно онлайн или лично в приёмной комиссии.</li>
          <li>Каждый абитуриент может выбрать до 3 направлений подготовки.</li>
          <li>Все документы проходят автоматическую валидацию и проверку на соответствие требованиям.</li>
        </ul>
      </template>
    </Card>

    <Card class="mb-4">
      <template #title>Этапы поступления</template>
      <template #content>
        <ol class="list-decimal pl-5 space-y-1">
          <li>Регистрация и подача документов через онлайн-портал.</li>
          <li>Проверка данных системой и подтверждение статуса.</li>
          <li>Прохождение вступительных испытаний (если требуется).</li>
          <li>Публикация результатов и зачисление.</li>
        </ol>
      </template>
    </Card>

    <Card>
      <template #title>Необходимые документы</template>
      <template #content>
        <ul class="list-disc pl-5 space-y-1">
          <li>Удостоверение личности (паспорт).</li>
          <li>Аттестат или диплом о предыдущем образовании.</li>
          <li>Фотография 3×4.</li>
          <li>Медицинская справка по форме 086-У.</li>
        </ul>
      </template>
    </Card>
  </div>
</template>

<script setup lang="ts">
import Card from "primevue/card"
</script>

<style scoped>
p {
  line-height: 1.6;
}
</style>
