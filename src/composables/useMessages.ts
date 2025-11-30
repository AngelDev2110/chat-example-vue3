import { ref, readonly } from 'vue'
import type { Message, YesNoResponse } from '@/types/chat/composables/useMessage'

const messages = ref<Message[]>([])
const isWritting = ref(false)

export const useMessages = () => {
  const addMessage = (message: Message): void => {
    messages.value.push(message)
    onMessageAdded(message)
  }

  const onMessageAdded = async (message: Message): Promise<void> => {
    try {
      if (message.isExternal || !message.message.includes('?')) return
      isWritting.value = true
      const res: YesNoResponse = await fetch('https://yes-no-wtf.vercel.app/api').then((r) =>
        r.json(),
      )
      isWritting.value = false
      addMessage({
        id: `${new Date().getTime()}`,
        message: res.answer,
        isExternal: true,
        image: res.image,
      })
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
    } catch (error) {
      console.log('Error on response message')
      isWritting.value = false
    }
  }

  return {
    messages: readonly(messages),
    isWritting: readonly(isWritting),
    addMessage,
  }
}
