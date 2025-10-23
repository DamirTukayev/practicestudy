<template>
  <div class="chat-page">
    <h2>Чат с консультантом</h2>

    <div class="chat-box" ref="chatBox">
      <div
          v-for="(msg, index) in messages"
          :key="index"
          :class="['message', msg.from === 'user' ? 'user' : 'bot']"
      >
        <span>{{ msg.text }}</span>
      </div>
    </div>

    <div class="chat-input">
      <InputText
          v-model="inputMessage"
          placeholder="Введите сообщение..."
          class="input-field"
          @keyup.enter="sendMessage"
      />
      <Button
          icon="pi pi-send"
          label="Отправить"
          @click="sendMessage"
          :disabled="!inputMessage.trim()"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, nextTick } from "vue"
import InputText from "primevue/inputtext"
import Button from "primevue/button"

interface Message {
  from: "user" | "bot"
  text: string
}

const messages = ref<Message[]>([
  { from: "bot", text: "Здравствуйте! Чем могу помочь?" },
])

const inputMessage = ref("")
const chatBox = ref<HTMLElement | null>(null)

const sendMessage = async () => {
  const text = inputMessage.value.trim()
  if (!text) return

  // Добавляем сообщение пользователя
  messages.value.push({ from: "user", text })
  inputMessage.value = ""

  await nextTick()
  scrollToBottom()

  // Эмуляция ответа бота
  setTimeout(() => {
    const responses = [
      "Спасибо за вопрос! Мы свяжемся с вами.",
      "Для подачи документов перейдите в раздел 'Документы'.",
      "Вы можете узнать статус заявки в разделе 'Статус заявки'.",
      "Пожалуйста, уточните ваш вопрос.",
    ]
    const reply =
        responses[Math.floor(Math.random() * responses.length)]
    messages.value.push({ from: "bot", text: reply })

    nextTick(scrollToBottom)
  }, 1000)
}

const scrollToBottom = () => {
  if (chatBox.value) {
    chatBox.value.scrollTop = chatBox.value.scrollHeight
  }
}
</script>

<style scoped>
.chat-page {
  max-width: 700px;
  margin: 40px auto;
  background: #fff;
  padding: 24px;
  border-radius: 12px;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.08);
  display: flex;
  flex-direction: column;
  height: 80vh;
}

.chat-box {
  flex: 1;
  overflow-y: auto;
  margin-bottom: 16px;
  padding: 12px;
  background: #f9fafb;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
}

.message {
  max-width: 75%;
  padding: 10px 14px;
  border-radius: 14px;
  margin-bottom: 8px;
  line-height: 1.4;
  word-break: break-word;
}

.message.user {
  background-color: #dbeafe;
  align-self: flex-end;
  text-align: right;
}

.message.bot {
  background-color: #e5e7eb;
  align-self: flex-start;
}

.chat-input {
  display: flex;
  gap: 8px;
  align-items: center;
}

.input-field {
  flex: 1;
}
</style>
