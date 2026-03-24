import { useMutation, useQueryClient } from '@tanstack/react-query';
import { COOKIE_NAMES } from '@/constants.ts';
import Cookies from 'js-cookie';
import { api } from '@/services/api.ts';
import type { CreateQuizRequest, QuizResponse } from '../interfaces/quiz.dto.interfece';
import type { QuizModel } from '../interfaces/quiz.models.interface';

// Hook para criar um novo quiz
export function useCreateQuiz() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: createQuiz,
        onSuccess: () => {
            // Invalida a cache de quizzes para forçar um refetch
            queryClient.invalidateQueries({ queryKey: ['quizzes'] });
        },
    });
}

async function createQuiz(quizData: CreateQuizRequest): Promise<QuizModel> {
    try {
        const token = Cookies.get(COOKIE_NAMES.SESSION_TOKEN);
        if (!token) {
            throw new Error('No session token found');
        }

        const response = await api.post<QuizResponse>('/quizzes', quizData, {
            headers: {
                Authorization: `Bearer ${token}`,
                'Content-Type': 'application/json',
            },
        });

        return mapQuizResponseToModel(response.data);
    } catch (error) {
        console.error('Error creating quiz:', error);
        throw error;
    }
}

// Função auxiliar para mapear a resposta do backend para o modelo do frontend
function mapQuizResponseToModel(item: QuizResponse): QuizModel {
    return {
        id: item.id_quiz?.toString() ?? '',
        titulo: item.titulo ?? '',
        descricao: item.descricao ?? '',
        pontos: item.pontos ?? 0,
        dataLimite: item.data_limite ? new Date(item.data_limite) : null,
        dataInicio: item.data_inicio ? new Date(item.data_inicio) : null,
        dataFim: item.data_fim ? new Date(item.data_fim) : null,
        criadoPorIa: item.criado_por_ia ?? false,
        status: mapBackendStatusToFrontend(item.status),
        turmaId: item.turma_id?.toString(),
        perguntas: item.perguntas?.map((q) => ({
            id: q.id_pergunta_quiz?.toString(),
            enunciado: q.enunciado ?? '',
            tipo: q.tipo ?? 'multipla_escolha',
            ordem: q.ordem ?? 0,
            alternativas: q.alternativas?.map((a) => ({
                id: a.id_alternativa_quiz?.toString(),
                texto: a.texto ?? '',
                correta: a.correta ?? false,
                ordem: a.ordem,
            })) ?? [],
        })),
        totalPerguntas: item.perguntas?.length ?? 0,
        criadoEm: item.criado_em ? new Date(item.criado_em) : undefined,
        atualizadoEm: item.atualizado_em ? new Date(item.atualizado_em) : undefined,
    };
}

// Mapeia o status do backend para o tipo do frontend
function mapBackendStatusToFrontend(status?: string): 'PENDING' | 'ACTIVE' | 'COMPLETED' | 'CANCELLED' {
    const statusMap: Record<string, 'PENDING' | 'ACTIVE' | 'COMPLETED' | 'CANCELLED'> = {
        'PENDING': 'PENDING',
        'ACTIVE': 'ACTIVE',
        'COMPLETED': 'COMPLETED',
        'CANCELLED': 'CANCELLED',
    };
    return statusMap[status?.toUpperCase() ?? 'PENDING'] ?? 'PENDING';
}

