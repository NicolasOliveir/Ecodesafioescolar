// Interfaces de modelo para Quiz

// Alternativa de uma pergunta
export interface AlternativeModel {
    id?: string;
    texto: string;
    correta: boolean;
    ordem?: number;
}

// Pergunta completa com alternativas
export interface QuestionModel {
    id?: string;
    enunciado: string;
    tipo: string;
    ordem: number;
    alternativas: AlternativeModel[];
}

export interface AnswerModel {
    id?: string;
    perguntaId: string;
    alternativaId: string;
    usuarioId: number;
    quizId: number;
}

// Resumo de pergunta (sem alternativas)
export interface QuestionSummary {
    id: string;
    enunciado: string;
    tipo: string;
    ordem: number;
}

// Quiz completo com todas as informações
export interface QuizModel {
    id: string;
    titulo: string;
    descricao: string;
    pontos: number;
    dataLimite: Date | null;
    dataInicio: Date | null;
    dataFim: Date | null;
    criadoPorIa: boolean;
    status: 'PENDING' | 'ACTIVE' | 'COMPLETED' | 'CANCELLED';
    turmaId?: string[]; // Array de IDs de turmas (como strings)
    perguntas?: QuestionModel[];
    pontuacao?: number;
    totalPerguntas?: number;
    criadoEm?: Date;
    atualizadoEm?: Date;
}

// Quiz do estudante (visão simplificada)
export interface StudentQuizModel {
    id: string;
    titulo: string;
    descricao: string;
    dataLimite: Date | null;
    totalPerguntas: number;
    status: 'PENDING' | 'COMPLETED';
    pontos?: number; // Pontuação obtida pelo aluno
    pontosMaximos?: number; // Pontuação máxima do quiz
}

