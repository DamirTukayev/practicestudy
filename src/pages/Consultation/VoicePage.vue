<template>
  <div class="voice-page">
    <h2>Голосовые сообщения</h2>

    <div class="recorder">
      <Button
          :icon="isRecording ? 'pi pi-stop' : 'pi pi-microphone'"
          :label="isRecording ? 'Остановить запись' : 'Начать запись'"
          class="record-btn"
          @click="toggleRecording"
      />

      <div v-if="audioUrl" class="playback">
        <audio
            ref="audioRef"
            :src="audioUrl"
            controls
            @canplay="audioReady = true"
        ></audio>
        <Button
            icon="pi pi-send"
            label="Отправить"
            class="send-btn"
            severity="success"
            @click="sendVoice"
        />
      </div>
    </div>

    <div class="messages">
      <div
          v-for="(msg, i) in sentMessages"
          :key="i"
          class="message"
      >
        <span>{{ msg.text }}</span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from "vue"
import Button from "primevue/button"

const isRecording = ref(false)
const mediaRecorder = ref<MediaRecorder | null>(null)
const audioChunks: BlobPart[] = []
const audioUrl = ref<string | null>(null)
const sentMessages = ref<{ text: string }[]>([])
const audioReady = ref(false)
const audioRef = ref<HTMLAudioElement | null>(null)
let stream: MediaStream | null = null

const toggleRecording = async () => {
  if (isRecording.value) {
    mediaRecorder.value?.stop()
    isRecording.value = false
    return
  }

  try {
    stream = await navigator.mediaDevices.getUserMedia({ audio: true })
    const mimeType =
        MediaRecorder.isTypeSupported("audio/mp4") ?
            "audio/mp4" :
            "audio/webm"
    mediaRecorder.value = new MediaRecorder(stream, { mimeType })

    audioChunks.length = 0
    mediaRecorder.value.ondataavailable = (event) => {
      if (event.data.size > 0) {
        audioChunks.push(event.data)
      }
    }

    mediaRecorder.value.onstop = () => {
      const blob = new Blob(audioChunks, { type: mimeType })
      const reader = new FileReader()
      reader.onload = () => {
        audioUrl.value = reader.result as string
      }
      reader.readAsDataURL(blob)

      // Останавливаем микрофон
      stream?.getTracks().forEach((track) => track.stop())
      stream = null
    }

    mediaRecorder.value.start()
    isRecording.value = true
  } catch (err) {
    alert("Ошибка доступа к микрофону: " + (err as Error).message)
  }
}

const sendVoice = () => {
  if (!audioUrl.value) return

  sentMessages.value.push({
    text: "🎤 Голосовое сообщение успешно отправлено!",
  })
  audioUrl.value = null
}
</script>

<style scoped>
.voice-page {
  max-width: 600px;
  margin: 40px auto;
  background: #fff;
  padding: 24px;
  border-radius: 12px;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.08);
}

.recorder {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
}

.record-btn {
  width: 220px;
}

.playback {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
}

.send-btn {
  margin-top: 8px;
}

.messages {
  margin-top: 24px;
  border-top: 1px solid #e5e7eb;
  padding-top: 16px;
}

.message {
  background: #f3f4f6;
  padding: 10px 14px;
  border-radius: 10px;
  margin-bottom: 10px;
}
</style>
