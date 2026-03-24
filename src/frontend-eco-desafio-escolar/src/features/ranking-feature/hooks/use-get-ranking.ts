import { COOKIE_NAMES, QUERY_KEYS } from '@/constants';
import { api } from '@/services/api.ts';
import { useQuery } from '@tanstack/react-query';
import type { UseQueryOptions } from '@tanstack/react-query';
import { isAxiosError } from 'axios';
import Cookies from 'js-cookie';
import type { RankingEntry, Turma } from '../interfaces/ranking.models.interface.ts';

type QueryOptions<T> = Omit<UseQueryOptions<T, Error, T, any>, 'queryKey' | 'queryFn'>;

// Hook para ranking geral
export function useGetRankingGeral(
    professorId?: string | number,
    options?: QueryOptions<RankingEntry[]>
) {
    return useQuery({
        queryKey: [QUERY_KEYS.RANKING, 'geral', professorId],
        queryFn: () => getRankingGeral(professorId),
        enabled: !!professorId,
        ...options,
    });
}

// Hook para ranking por turma
export function useGetRankingByTurma(
    turmaId: number | null,
    options?: QueryOptions<RankingEntry[]>
) {
    return useQuery({
        queryKey: [QUERY_KEYS.RANKING, 'turma', turmaId],
        queryFn: () => getRankingByTurma(turmaId!),
        enabled: !!turmaId,
        ...options,
    });
}

// Hook para buscar turmas do professor
export function useGetTurmasByProfessor(professorId: string | number, options?: QueryOptions<Turma[]>) {
    return useQuery({
        queryKey: [QUERY_KEYS.TURMAS, 'professor', professorId],
        queryFn: () => getTurmasByProfessor(professorId),
        enabled: !!professorId,
        ...options,
    });
}

export async function getRankingGeral(professorId?: string | number): Promise<RankingEntry[]>{
    try {
        const cookies = Cookies.get(COOKIE_NAMES.SESSION_TOKEN);
        if (!cookies){
            throw new Error('No session token found');
        }

        const response = await api.get<any[]>(`/ranking/${professorId}`,{
        });

        return response.data.map((item,index) => ({
            id: item.id_usuario?.toString()|| index.toString(),
            rank: index + 1,
            name: item.name || item.nome,
            points: item.points || item.pontosTotais || 0,
            challenges: item.challenges || item.desafios || 0,
            quizzes: item.quizzes || 0,
        }));
    }catch (error){
        if (isAxiosError(error)){
            throw new Error(error.response?.data?.message || 'Erro ao buscar ranking geral');
        }
        throw error;
    }

}

export async function getRankingByTurma(turmaId: number): Promise<RankingEntry[]> {
    try {
        const cookies = Cookies.get(COOKIE_NAMES.SESSION_TOKEN);
        if (!cookies) {
            throw new Error('No session token found');
        }

        const response = await api.get<any[]>(`/ranking/turma/${turmaId}`, {
            headers: {
                Authorization: `Bearer ${cookies}`,
            },
        });

        return response.data.map((item, index) => ({
            id: item.id_usuario?.toString() || index.toString(),
            rank: index + 1,
            name: item.name || item.nome,
            points: item.points || item.pontosTotais || 0,
            challenges: item.challenges || item.desafios || 0,
            quizzes: item.quizzes || 0,
        }));
    } catch (error) {
        if (isAxiosError(error)) {
            throw new Error(error.response?.data?.message || 'Erro ao buscar ranking da turma');
        }
        throw error;
    }
}

export async function getTurmasByProfessor(professorId: string | number): Promise<Turma[]> {
    try {
        const cookies = Cookies.get(COOKIE_NAMES.SESSION_TOKEN);
        if (!cookies) {
            throw new Error('No session token found');
        }

        const response = await api.get<Turma[]>(`/turmas/professor/${professorId}`, {
            headers: {
                Authorization: `Bearer ${cookies}`,
            },
        });

        return response.data;
    } catch (error) {
        if (isAxiosError(error)) {
            throw new Error(error.response?.data?.message || 'Erro ao buscar turmas do professor');
        }
        throw error;
    }
}
