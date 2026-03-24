// Utility functions for working with quizzes

import type { QuizModel } from '../interfaces/quiz.models.interface';

/**
 * Verifica se um quiz está ativo (pode ser respondido)
 */
export function isQuizActive(quiz: QuizModel): boolean {
    if (quiz.status !== 'ACTIVE' && quiz.status !== 'PENDING') {
        return false;
    }

    const now = new Date();

    // Verifica se já começou
    if (quiz.dataInicio && new Date(quiz.dataInicio) > now) {
        return false;
    }

    // Verifica se já terminou
    if (quiz.dataFim && new Date(quiz.dataFim) < now) {
        return false;
    }

    return true;
}

/**
 * Verifica se um quiz está expirado
 */
export function isQuizExpired(quiz: QuizModel): boolean {
    if (!quiz.dataLimite) return false;
    return new Date(quiz.dataLimite) < new Date();
}

/**
 * Calcula o tempo restante até o deadline (em dias)
 */
export function getDaysUntilDeadline(quiz: QuizModel): number | null {
    if (!quiz.dataLimite) return null;

    const now = new Date();
    const deadline = new Date(quiz.dataLimite);
    const diff = deadline.getTime() - now.getTime();
    const days = Math.ceil(diff / (1000 * 60 * 60 * 24));

    return days;
}

/**
 * Formata a data do quiz para exibição
 */
export function formatQuizDate(date: Date | string | null): string {
    if (!date) return 'Sem prazo';

    const dateObj = typeof date === 'string' ? new Date(date) : date;
    return new Intl.DateTimeFormat('pt-BR', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
    }).format(dateObj);
}

/**
 * Retorna uma mensagem de status amigável
 */
export function getQuizStatusMessage(quiz: QuizModel): string {
    switch (quiz.status) {
        case 'PENDING':
            return 'Pendente';
        case 'ACTIVE':
            if (isQuizExpired(quiz)) {
                return 'Prazo expirado';
            }
            return 'Ativo';
        case 'COMPLETED':
            return 'Concluído';
        case 'CANCELLED':
            return 'Cancelado';
        default:
            return 'Desconhecido';
    }
}

/**
 * Retorna a cor do badge de status
 */
export function getQuizStatusColor(quiz: QuizModel): 'green' | 'yellow' | 'red' | 'gray' {
    if (quiz.status === 'COMPLETED') return 'green';
    if (quiz.status === 'CANCELLED') return 'gray';
    if (isQuizExpired(quiz)) return 'red';
    if (quiz.status === 'ACTIVE') return 'green';
    return 'yellow';
}

/**
 * Converte um QuizModel para CreateQuizRequest (para duplicar quizzes)
 */
export function quizToCreateRequest(quiz: QuizModel) {
    return {
        titulo: quiz.titulo,
        descricao: quiz.descricao,
        pontos: quiz.pontos,
        data_limite: quiz.dataLimite?.toISOString() ?? null,
        data_inicio: quiz.dataInicio?.toISOString() ?? null,
        data_fim: quiz.dataFim?.toISOString() ?? null,
        criado_por_ia: quiz.criadoPorIa,
        status: quiz.status,
        perguntas: quiz.totalPerguntas,
    };
}

/**
 * Valida se os dados do quiz estão corretos antes de enviar
 */
export function validateQuizData(data: {
    titulo?: string;
    descricao?: string;
    pontos?: number;
    data_limite?: string | null;
}): { valid: boolean; errors: string[] } {
    const errors: string[] = [];

    if (!data.titulo || data.titulo.trim().length < 3) {
        errors.push('O título deve ter pelo menos 3 caracteres');
    }

    if (!data.descricao || data.descricao.trim().length < 10) {
        errors.push('A descrição deve ter pelo menos 10 caracteres');
    }

    if (data.pontos !== undefined && (data.pontos < 0 || data.pontos > 1000)) {
        errors.push('Os pontos devem estar entre 0 e 1000');
    }

    if (data.data_limite) {
        const deadline = new Date(data.data_limite);
        if (deadline < new Date()) {
            errors.push('A data limite não pode estar no passado');
        }
    }

    return {
        valid: errors.length === 0,
        errors,
    };
}

