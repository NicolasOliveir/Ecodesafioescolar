import { useMutation, useQueryClient } from '@tanstack/react-query';
import { COOKIE_NAMES } from '@/constants.ts';
import Cookies from 'js-cookie';
import { api } from '@/services/api.ts';

export function useDeleteQuiz() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: deleteQuiz,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['quizzes'] });
        },
    });
}

async function deleteQuiz(id: string): Promise<void> {
    try {
        const token = Cookies.get(COOKIE_NAMES.SESSION_TOKEN);
        if (!token) {
            throw new Error('No session token found');
        }

        await api.delete(`/quizzes/${id}`, {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        });
    } catch (error) {
        console.error(`Error deleting quiz with id ${id}:`, error);
        throw error;
    }
}