export interface Props {
  message: string
  isExternal: boolean
  image?: string
}

export type MessageClasses = Record<string, Record<string, boolean>>
