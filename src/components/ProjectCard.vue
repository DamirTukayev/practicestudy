<template>
  <Card class="project-card">
    <template #title>{{ title }}</template>
    <template #content>
      <ul class="list">
        <li v-for="(item, index) in items" :key="index">{{ item }}</li>
      </ul>
    </template>
  </Card>
</template>

<script setup lang="ts">
import { defineProps } from "vue";
import Card from "primevue/card";

defineProps<{
  title: string;
  items: string[];
}>();
</script>

<style scoped>
.project-card {
  width: 100%;
  max-width: 600px;
  margin: 1rem auto;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
  border-radius: 12px;
}
.list {
  padding-left: 1.2rem;
  margin: 0;
}
.list li {
  margin-bottom: 0.4rem;
}
</style>
