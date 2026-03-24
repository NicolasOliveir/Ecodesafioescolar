import { object, string, type InferType } from 'yup'

export const manageSearchSchema = object({
  tab: string().oneOf(['quizzes', 'desafios']).optional(),
})

export type ManageSearchParams = InferType<typeof manageSearchSchema>