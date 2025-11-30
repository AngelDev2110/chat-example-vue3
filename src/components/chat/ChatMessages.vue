<template>
  <div ref="chatMessagesRef" class="flex-1 overflow-y-auto p-4">
    <div class="flex flex-col space-y-2">
      <ChatBubble v-for="message in messages" :key="message.id" v-bind="message" />
      <LoadingChatBuble v-if="isWritting" />
    </div>
  </div>
</template>

<script lang="ts" setup>
// Imports
import ChatBubble from './ChatBubble.vue'
import { useMessages } from '@/composables/useMessages'
import LoadingChatBuble from './LoadingChatBuble.vue'
import { ref, watch } from 'vue'

// Component Options

// Props and Emits

// Composition API Helpers

// Reactive Variables
const { messages, isWritting } = useMessages()
const chatMessagesRef = ref<HTMLDivElement | null>(null)

// Computed Properties

// Watchers
watch(
  messages,
  () => {
    setTimeout(() => {
      chatMessagesRef.value?.scrollTo({
        top: chatMessagesRef.value.scrollHeight,
        behavior: 'smooth',
      })
    }, 100)
  },
  { deep: true },
)

// Lifecycle Hooks

// Methods
</script>
