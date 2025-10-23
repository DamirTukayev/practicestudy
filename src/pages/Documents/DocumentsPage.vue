<template>
  <div class="documents-page">
    <Card class="upload-card">
      <template #title>📄 Отправка документов</template>
      <template #content>
        <form @submit.prevent="handleSubmit" class="form">

          <div class="form-row">
            <label for="fullName">ФИО</label>
            <InputText
                id="fullName"
                v-model="form.fullName"
                placeholder="Введите полное имя"
                required
            />
          </div>

          <div class="form-row">
            <label for="email">Email</label>
            <InputText
                id="email"
                type="email"
                v-model="form.email"
                placeholder="Введите адрес эл. почты"
                required
            />
          </div>

          <div class="form-row">
            <label for="specialty">Выбранная специальность</label>
            <Dropdown
                id="specialty"
                v-model="form.specialty"
                :options="specialties"
                optionLabel="label"
                optionValue="value"
                placeholder="Выберите специальность"
            />
          </div>

          <div class="form-row">
            <label>Скан паспорта</label>
            <FileUpload
                mode="basic"
                name="passport"
                chooseLabel="Загрузить"
                accept=".pdf,.jpg,.png"
                @select="onFileSelect($event, 'passport')"
            />
          </div>

          <div class="form-row">
            <label>Аттестат/Диплом</label>
            <FileUpload
                mode="basic"
                name="diploma"
                chooseLabel="Загрузить"
                accept=".pdf,.jpg,.png"
                @select="onFileSelect($event, 'diploma')"
            />
          </div>

          <div class="form-row">
            <Button type="submit" label="Отправить" icon="pi pi-send" />
          </div>

        </form>

        <Message v-if="success" severity="success" :closable="false">
          Документы успешно отправлены!
        </Message>
      </template>
    </Card>
  </div>
</template>

<script setup lang="ts">
import { ref } from "vue";
import Card from "primevue/card";
import InputText from "primevue/inputtext";
import Dropdown from "primevue/dropdown";
import FileUpload from "primevue/fileupload";
import Button from "primevue/button";
import Message from "primevue/message";

const form = ref({
  fullName: "",
  email: "",
  specialty: "",
  passport: null as File | null,
  diploma: null as File | null,
});

const success = ref(false);

const specialties = [
  { label: "Информационные системы", value: "it" },
  { label: "Энергетика", value: "energy" },
  { label: "Экономика", value: "economics" },
  { label: "Механика", value: "mechanics" },
];

function onFileSelect(event: any, field: "passport" | "diploma") {
  form.value[field] = event.files[0];
}

function handleSubmit() {
  console.log("Отправленные данные:", form.value);
  success.value = true;
  setTimeout(() => (success.value = false), 4000);
}
</script>

<style scoped>
.documents-page {
  display: flex;
  justify-content: center;
  padding: 2rem;
  background: #f9fafc;
  min-height: 100vh;
}
.upload-card {
  width: 100%;
  max-width: 600px;
}
.form {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}
.form-row {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}
label {
  font-weight: 600;
  color: #2b3a55;
}
</style>
