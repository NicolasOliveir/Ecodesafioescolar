import { object, string, type InferType, type Schema } from 'yup'

export const createQuizSubmissionSchema = (questionIds: string[]) => {
  const answerSchemas: Record<string, Schema<string>> = {}

  questionIds.forEach((id) => {
    answerSchemas[id] = string().required('Esta pergunta é obrigatória.')
  })

  return object({
    // O objeto 'answers' conterá todas as respostas
    answers: object(answerSchemas).required(),
  })
}

export type QuizSubmissionFormData = InferType<ReturnType<typeof createQuizSubmissionSchema>>