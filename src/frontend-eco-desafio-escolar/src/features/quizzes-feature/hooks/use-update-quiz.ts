import { useMutation, useQueryClient } from '@tanstack/react-query';
import { COOKIE_NAMES } from '@/constants.ts';
import Cookies from 'js-cookie';
import { api } from '@/services/api.ts';
import type { UpdateQuizRequest } from '../interfaces/quiz.dto.interfece';

// Hook para atualizar um quiz existente
export function useUpdateQuiz() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ id, data }: { id: string; data: UpdateQuizRequest }) => updateQuiz(id, data),
        onSuccess: (_, variables) => {
            // Invalida a cache de quizzes e do quiz específico
            queryClient.invalidateQueries({ queryKey: ['quizzes'] });
            queryClient.invalidateQueries({ queryKey: ['quiz', variables.id] });
        },
    });
}

async function updateQuiz(id: string, quizData: UpdateQuizRequest): Promise<void> {
    try {
        const token = Cookies.get(COOKIE_NAMES.SESSION_TOKEN);
        if (!token) {
            throw new Error('No session token found');
        }

        await api.put(`/quizzes/${id}`, quizData, {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        });
    } catch (error) {
        console.error(`Error updating quiz with id ${id}:`, error);
        throw error;
    }
}

