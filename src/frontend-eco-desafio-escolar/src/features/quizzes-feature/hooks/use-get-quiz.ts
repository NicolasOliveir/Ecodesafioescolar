import { useQuery } from '@tanstack/react-query';
import { COOKIE_NAMES } from '@/constants.ts';
import Cookies from 'js-cookie';
import { api } from '@/services/api.ts';
import type { QuizResponse, PerguntaQuizResponse, AlternativaQuizResponse } from '../interfaces/quiz.dto.interfece';
import type { QuizModel, QuestionModel, AlternativeModel } from '../interfaces/quiz.models.interface';

// Hook para buscar todos os quizzes
export function useGetQuizzes() {
    return useQuery({
        queryKey: ['quizzes'],
        queryFn: getQuizzes,
    });
}

async function getQuizzes(): Promise<QuizModel[]> {
    try {
        const token = Cookies.get(COOKIE_NAMES.SESSION_TOKEN);
        if (!token) {
            throw new Error('No session token found');
        }

        const response = await api.get<QuizResponse[]>('/quizzes', {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        });

        return response.data.map(mapQuizResponseToModel);
    } catch (error) {
        console.error('Error fetching quizzes:', error);
        throw error;
    }
}

// Mapeia uma alternativa do backend para o modelo do frontend
function mapAlternativeResponseToModel(alt: AlternativaQuizResponse): AlternativeModel {
    return {
        id: alt.id_alternativa_quiz?.toString(),
        texto: alt.texto ?? '',
        correta: alt.correta ?? false,
        ordem: alt.ordem,
    };
}

// Mapeia uma pergunta do backend para o modelo do frontend
function mapQuestionResponseToModel(question: PerguntaQuizResponse): QuestionModel {
    return {
        id: question.id_pergunta_quiz?.toString(),
        enunciado: question.enunciado ?? '',
        tipo: question.tipo ?? 'multipla_escolha',
        ordem: question.ordem ?? 0,
        alternativas: question.alternativas?.map(mapAlternativeResponseToModel) ?? [],
    };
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
        turmaId: item.turma_id?.map(i => i.toString()),
        perguntas: item.perguntas?.map(mapQuestionResponseToModel),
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


export function useGetQuizzesByTurma(turmaId: number[]) {
    return useQuery({
        queryKey: ['quizzes', 'turmas', turmaId],
        queryFn: () => getQuizzesByTurma(turmaId),
        enabled: turmaId.length > 0, // Só executa se houver IDs
    });
}

async function getQuizzesByTurma(turmaIds: number[]): Promise<QuizModel[]> {
    try {
        const token = Cookies.get(COOKIE_NAMES.SESSION_TOKEN);
        if (!token) {
            throw new Error('No session token found');
        }

        const params = new URLSearchParams();
        turmaIds.forEach(id => params.append('turmaIds', id.toString()));

        const response = await api.get<QuizResponse[]>(`/quizzes/turma?${params.toString()}`, {
            headers: {
                Authorization: `Bearer ${token}`,
                'Content-Type': 'application/json',
            },
        });

        return response.data.map(mapQuizResponseToModel);
    } catch (error) {
        console.error('Error fetching quizzes for turma:', error);
        throw error;
    }
}
