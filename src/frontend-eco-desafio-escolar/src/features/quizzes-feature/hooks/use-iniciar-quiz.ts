import { useMutation, useQueryClient } from '@tanstack/react-query';
import { COOKIE_NAMES } from '@/constants.ts';
import Cookies from 'js-cookie';
import { api } from '@/services/api.ts';

/**
 * Hook para iniciar um quiz (mudar status de PENDING para IN_PROGRESS)
 */
export function useIniciarQuiz() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ alunoId, quizId }: { alunoId: number; quizId: number }) =>
            iniciarQuiz(alunoId, quizId),
        onSuccess: () => {
            // Invalida as queries de quizzes para atualizar status
            queryClient.invalidateQueries({ queryKey: ['quizzes'] });
        },
    });
}

async function iniciarQuiz(alunoId: number, quizId: number): Promise<void> {
    try {
        const token = Cookies.get(COOKIE_NAMES.SESSION_TOKEN);
        if (!token) {
            throw new Error('No session token found');
        }

        await api.post(`/aluno-quiz/iniciar/${alunoId}/${quizId}`, null, {
            headers: {
                Authorization: `Bearer ${token}`,
                'Content-Type': 'application/json',
            },
        });
    } catch (error) {
        console.error('Error iniciando quiz:', error);
        throw error;
    }
}

