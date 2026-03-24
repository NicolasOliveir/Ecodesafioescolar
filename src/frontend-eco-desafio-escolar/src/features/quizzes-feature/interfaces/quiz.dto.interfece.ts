export interface AlternativaQuizResponse {
    id_alternativa_quiz?: number;
    texto: string;
    correta: boolean;
    ordem?: number;
    pergunta_quiz_id?: number;
}

export interface PerguntaQuizResponse {
    id_pergunta_quiz?: number;
    enunciado: string;
    tipo: string;
    ordem: number;
    quiz_id?: number;
    alternativas?: AlternativaQuizResponse[];
    created_at?: string;
}

export interface QuizResponse {
    id_quiz?: number;
    titulo: string;
    descricao: string;
    pontos: number;
    data_limite: string | null; // ISO string
    data_inicio: string | null;
    data_fim: string | null;
    criado_por_ia: boolean;
    status: string;
    turma_id?: number[]; // Array de IDs de turmas
    perguntas?: PerguntaQuizResponse[];
    criado_em?: string;
    atualizado_em?: string;
}

export interface CreateAlternativaRequest {
    texto: string;
    correta: boolean;
    ordem: number; // Obrigatório
}

export interface CreatePerguntaRequest {
    enunciado: string;
    tipo: string;
    ordem: number;
    alternativas?: CreateAlternativaRequest[];
}

export interface CreateQuizRequest {
    titulo: string;
    descricao: string;
    pontos: number;
    data_limite?: string | null; // ISO string
    data_inicio?: string | null;
    data_fim?: string | null;
    criado_por_ia?: boolean;
    status?: string;
    turma_id?: number[];
    perguntas?: CreatePerguntaRequest[];
}

export interface UpdateQuizRequest {
    titulo?: string;
    descricao?: string;
    pontos?: number;
    data_limite?: string | null;
    data_inicio?: string | null;
    data_fim?: string | null;
    criado_por_ia?: boolean;
    status?: string;
    turma_id?: number[]; // Array de IDs de turmas
    perguntas?: CreatePerguntaRequest[]; // Incluir perguntas no update
}

export interface QuizListResponse {
    id: string;
    titulo: string;
    descricao: string;
    pontos: number;
    dataLimite: Date | null;
    totalPerguntas: number;
    status: 'PENDING' | 'ACTIVE' | 'COMPLETED' | 'CANCELLED';
    criadoPorIa: boolean;
}

export type StudentQuizDTO = {
    id: string;
    title: string;
    description: string;
    deadline: Date | null;
    totalQuestions: number;
    status: 'PENDING' | 'COMPLETED';
    score?: number; // Pontuação obtida
    maxScore?: number; // Pontuação máxima
};

export interface SubmitQuizRequest {
    userId: number;
    quizId: number;
    respostas: Record<number, number>; // perguntaId -> alternativaId
}

export interface RespostaQuizResponse {
    perguntaId: number;
    textoPergunta: string;
    alternativaEscolhidaId: number;
    textoAlternativaEscolhida: string;
    correta: boolean;
    pontosObtidos: number;
    alternativaCorretaId: number;
    textoAlternativaCorreta: string;
}

export interface QuizResultResponse {
    titulo: string;
    totalPerguntas: number;
    acertos: number;
    pontuacao: number;
    respostas: RespostaQuizResponse[];
}

export interface AlunoQuizResponse {
    id: number;
    alunoId: number;
    quizId: number;
    quizTitulo: string;
    quizDescricao: string;
    quizPontos: number;
    status: 'PENDING' | 'IN_PROGRESS' | 'COMPLETED';
    dataAlocacao: string;
    dataInicio?: string;
    dataConclusao?: string;
    pontuacao?: number;
    tentativas: number;
}
