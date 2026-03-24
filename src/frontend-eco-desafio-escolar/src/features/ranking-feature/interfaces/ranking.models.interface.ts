export interface RankingEntry {
    id: string;
    rank: number;
    name: string;
    points: number;
    challenges: number;
    quizzes?: number;
}

export interface Turma {
    id_turma: number;
    nome_turma: string;
    serie: string;
    codigo_turma?: string;
}

