<template>
  <Menubar :model="menuItems" />
</template>

<script setup lang="ts">
import { ref } from "vue";
import { useRouter } from "vue-router";
import Menubar from "primevue/menubar";

const router = useRouter();

function goTo(path: string) {
  router.push(path);
}

const menuItems = ref([
  {
    label: "Главная",
    icon: "pi pi-home",
    command: () => goTo("/"),
  },
  {
    label: "Документы",
    icon: "pi pi-file",
    items: [
      { label: "Форма отправки", icon: "pi pi-send", command: () => goTo("/documents") },
      { label: "Статус заявки", icon: "pi pi-check-square", command: () => goTo("/status") },
      { label: "Валидация документов", icon: "pi pi-shield", command: () => goTo("/validation") },
    ],
  },
  {
    label: "Консультации",
    icon: "pi pi-comments",
    items: [
      { label: "Чат", icon: "pi pi-comment", command: () => goTo("/chat") },
      { label: "Голосовые сообщения", icon: "pi pi-microphone", command: () => goTo("/voice") },
    ],
  },
  {
    label: "Статистика",
    icon: "pi pi-chart-bar",
    items: [
      { label: "Заявки", icon: "pi pi-list", command: () => goTo("/stats/applications") },
      { label: "Специальности", icon: "pi pi-book", command: () => goTo("/stats/majors") },
      { label: "Прошлые годы", icon: "pi pi-calendar", command: () => goTo("/stats/years") },
    ],
  },
  {
    label: "Поступление",
    icon: "pi pi-graduation-cap",
    items: [
      { label: "Правила поступления", icon: "pi pi-info-circle", command: () => goTo("/rules") },
      { label: "Подбор специальности", icon: "pi pi-search", command: () => goTo("/match") },
      { label: "Сравнение программ", icon: "pi pi-sliders-h", command: () => goTo("/compare") },
    ],
  },
  {
    label: "Интеграции",
    icon: "pi pi-share-alt",
    items: [
      { label: "Telegram", icon: "pi pi-telegram", command: () => goTo("/telegram") },
      { label: "WhatsApp", icon: "pi pi-whatsapp", command: () => goTo("/whatsapp") },
    ],
  },
  {
    label: "О системе",
    icon: "pi pi-cog",
    items: [
      { label: "Цели проекта", icon: "pi pi-bullseye", command: () => goTo("/goals") },
      { label: "Целевая аудитория", icon: "pi pi-users", command: () => goTo("/audience") },
      { label: "Производительность", icon: "pi pi-gauge", command: () => goTo("/performance") },
      { label: "Безопасность", icon: "pi pi-lock", command: () => goTo("/security") },
    ],
  },
]);
</script>
