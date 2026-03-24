import { object, string, type InferType } from 'yup'

export const adminSearchSchema = object({
  tab: string().oneOf(['usuarios', 'turmas', 'escolas']).optional(),
})

export type AdminSearchParams = InferType<typeof adminSearchSchema>