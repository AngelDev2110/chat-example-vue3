import { Props as InitialMessage } from '@/types/chat/MyMessage'

export interface Message extends InitialMessage {
  id: string
}

export interface YesNoResponse {
  answer: string
  forced: boolean
  image: string
}
