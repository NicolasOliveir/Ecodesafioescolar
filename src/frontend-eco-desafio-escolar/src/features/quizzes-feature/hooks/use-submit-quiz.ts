import { useMutation, useQueryClient } from '@tanstack/react-query';
import { COOKIE_NAMES } from '@/constants.ts';
import Cookies from 'js-cookie';
import { api } from '@/services/api.ts';
import type { SubmitQuizRequest, QuizResultResponse } from '../interfaces';

/**
 * Hook para submeter as respostas de um quiz
 */
export function useSubmitQuiz() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: submitQuiz,
        onSuccess: () => {
            // Invalida as queries de quizzes para atualizar status
            queryClient.invalidateQueries({ queryKey: ['quizzes'] });
            queryClient.invalidateQueries({ queryKey: ['studentQuizzes'] });
        },
    });
}

async function submitQuiz(request: SubmitQuizRequest): Promise<QuizResultResponse> {
    try {
        const token = Cookies.get(COOKIE_NAMES.SESSION_TOKEN);
        if (!token) {
            throw new Error('No session token found');
        }

        const response = await api.post<QuizResultResponse>('/quizzes/submit', request, {
            headers: {
                Authorization: `Bearer ${token}`,
                'Content-Type': 'application/json',
            },
        });

        return response.data;
    } catch (error) {
        console.error('Error submitting quiz:', error);
        throw error;
    }
}

