<template>
  <div class="home-page">
    <h1 class="title">Система автоматизации приёма абитуриентов</h1>

    <ProjectCard
        title="🎯 Цель проекта"
        :items="[
        'Автоматизация приёма и консультирования студентов',
        'Сбор и обработка заявок',
        'Облегчение приёма и консультирования абитуриентов',
        'Передача и формирование данных о студентах',
        'Удобное взаимодействие (чат, голосовые сообщения)',
        'Статистика прошлых лет и проверка правил поступления',
        'Подбор специальности'
      ]"
    />

    <ProjectCard
        title="👥 Целевая аудитория"
        :items="['Абитуриенты', 'Приёмная комиссия', 'Руководство заведения']"
    />

    <ProjectCard
        title="⚙️ Функциональность решения"
        :items="[
        'Форма отправки документов',
        'Консультирование абитуриентов',
        'Чат (текст, голос)',
        'Статистика заявок и специальностей',
        'Сроки и правила поступления',
        'Подбор специальности',
        'Валидация документов и мониторинг статуса',
        'Сравнение программ обучения'
      ]"
    />
  </div>
</template>

<script setup lang="ts">
import ProjectCard from "@/components/ProjectCard.vue";
</script>

<style scoped>
.home-page {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2rem;
  padding: 2rem;
  background: #f9fafc;
  min-height: 100vh;
}

.title {
  font-size: 1.8rem;
  font-weight: 700;
  text-align: center;
  margin-bottom: 1rem;
  color: #2b3a55;
}
</style>
