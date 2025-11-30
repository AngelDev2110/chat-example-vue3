<template>
  <div :class="messageClasses.container" v-if="message">
    <div :class="messageClasses.messageBox">
      <span :class="messageClasses.message">
        {{ message }}
      </span>
      <img v-if="image" :src="image" alt="YesNoImage" class="w-52 h-52 object-cover rounded-md" />
    </div>
  </div>
</template>

<script lang="ts" setup>
// Imports
import { computed } from 'vue'
import type { MessageClasses, Props } from '@/types/chat/MyMessage'

// Component Options

// Props and Emits
const props = withDefaults(defineProps<Props>(), {
  message: '',
  isExternal: false,
})

// Composition API Helpers

// Reactive Variables

// Computed Properties
const messageClasses = computed<MessageClasses>(() => {
  return {
    container: { flex: true, 'justify-end': !props.isExternal },
    messageBox: {
      'bg-blue-500': !props.isExternal,
      'text-white': !props.isExternal,
      'bg-gray-300': props.isExternal,
      'text-black': props.isExternal,
      'rounded-lg': true,
      'max-w-xs': true,
      'p-2': true,
    },
    message: {
      capitalize: props.isExternal,
    },
  }
})

// Watchers

// Lifecycle Hooks

// Methods
</script>
