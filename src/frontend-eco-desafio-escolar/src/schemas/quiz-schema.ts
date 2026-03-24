import { array, date, number, object, string } from 'yup';

// 1. Schema para uma única Alternativa
const alternativeSchema = object({
  text: string().required('O texto da alternativa é obrigatório'),
});

// 2. Schema para uma única Pergunta
const questionSchema = object({
  questionText: string().required('O texto da pergunta é obrigatório'),
  alternatives: array()
    .of(alternativeSchema)
    .min(2, 'São necessárias pelo menos 2 alternativas')
    .required(),
  // Armazena o índice (0, 1, 2...) da alternativa correta
  correctAnswerIndex: number().required(
    'Você deve marcar uma resposta correta',
  ),
});

// 3. Schema principal do Quiz
export const quizSchema = object({
  title: string().required('O título do quiz é obrigatório'),
  description: string().optional().defined(),
  deadline: date().optional().defined(),
  questions: array()
    .of(questionSchema)
    .min(1, 'O quiz deve ter pelo menos 1 pergunta')
    .required(),
  turmas: array().of(number()).optional().defined(),
});
