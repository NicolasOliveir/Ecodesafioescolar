import { array, number, object, string } from 'yup';

export const challengeSchema = object({
    title: string().required('O título do desafio é obrigatório'),
    description: string().required('A descrição (instruções) é obrigatória'),
    points: number()
        .typeError('A pontuação deve ser um número')
        .min(1, 'A pontuação deve ser de no mínimo 1')
        .required('A pontuação é obrigatória'),
    turmas: array().of(number()).optional().defined(),
});