import { useQuery } from '@tanstack/react-query';
import { COOKIE_NAMES } from '@/constants.ts';
import Cookies from 'js-cookie';
import { api } from '@/services/api.ts';
import type {AlunoQuizResponse} from "@/features/quizzes-feature/interfaces/quiz.dto.interfece.ts";

/**
 * Hook para buscar quizzes disponíveis (PENDING e IN_PROGRESS) de um aluno
 */
export function useGetQuizzesDisponiveis(alunoId?: number) {
    return useQuery({
        queryKey: ['quizzes', 'disponiveis', alunoId],
        queryFn: () => getQuizzesDisponiveis(alunoId!),
        enabled: !!alunoId,
    });
}

/**
 * Hook para buscar quizzes concluídos (COMPLETED) de um aluno
 */
export function useGetQuizzesConcluidos(alunoId?: number) {
    return useQuery({
        queryKey: ['quizzes', 'concluidos', alunoId],
        queryFn: () => getQuizzesConcluidos(alunoId!),
        enabled: !!alunoId,
    });
}

/**
 * Hook para buscar todos os quizzes de um aluno por turma
 */
export function useGetQuizzesByTurmaEAluno(turmaIds: number[], alunoId?: number) {
    return useQuery({
        queryKey: ['quizzes', 'turma', turmaIds, alunoId],
        queryFn: () => getQuizzesByTurmaEAluno(turmaIds, alunoId!),
        enabled: turmaIds.length > 0 && !!alunoId,
    });
}

async function getQuizzesDisponiveis(alunoId: number): Promise<AlunoQuizResponse[]> {
    try {
        const token = Cookies.get(COOKIE_NAMES.SESSION_TOKEN);
        if (!token) {
            throw new Error('No session token found');
        }

        const response = await api.get<AlunoQuizResponse[]>(`/aluno-quiz/disponiveis/${alunoId}`, {
            headers: {
                Authorization: `Bearer ${token}`,
                'Content-Type': 'application/json',
            },
        });

        return response.data;
    } catch (error) {
        console.error('Error fetching quizzes disponíveis:', error);
        throw error;
    }
}

async function getQuizzesConcluidos(alunoId: number): Promise<AlunoQuizResponse[]> {
    try {
        const token = Cookies.get(COOKIE_NAMES.SESSION_TOKEN);
        if (!token) {
            throw new Error('No session token found');
        }

        const response = await api.get<AlunoQuizResponse[]>(`/aluno-quiz/concluidos/${alunoId}`, {
            headers: {
                Authorization: `Bearer ${token}`,
                'Content-Type': 'application/json',
            },
        });

        return response.data;
    } catch (error) {
        console.error('Error fetching quizzes concluídos:', error);
        throw error;
    }
}

async function getQuizzesByTurmaEAluno(turmaIds: number[], alunoId: number): Promise<AlunoQuizResponse[]> {
    try {
        const token = Cookies.get(COOKIE_NAMES.SESSION_TOKEN);
        if (!token) {
            throw new Error('No session token found');
        }

        const params = new URLSearchParams();
        turmaIds.forEach(id => params.append('turmaIds', id.toString()));
        params.append('alunoId', alunoId.toString());

        const response = await api.get<AlunoQuizResponse[]>(`/aluno-quiz/turma?${params.toString()}`, {
            headers: {
                Authorization: `Bearer ${token}`,
                'Content-Type': 'application/json',
            },
        });

        return response.data;
    } catch (error) {
        console.error('Error fetching quizzes by turma and aluno:', error);
        throw error;
    }
}

