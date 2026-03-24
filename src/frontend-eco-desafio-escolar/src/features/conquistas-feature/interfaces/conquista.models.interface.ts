/**
 * Interface para uma conquista do sistema
 */
export interface Conquista {
  id: number;
  nome: string;
  descricao: string;
  tipo: TipoConquista;
  valorNecessario: number;
  icone: string;
  raridade: Raridade;
  ativa: boolean;
  criadoEm: string;
}

/**
 * Tipos de conquista disponíveis
 */
export enum TipoConquista {
  PONTOS_TOTAIS = 'PONTOS_TOTAIS',
  DESAFIOS_COMPLETADOS = 'DESAFIOS_COMPLETADOS',
  QUIZZES_COMPLETADOS = 'QUIZZES_COMPLETADOS',
  SEQUENCIA_DIAS = 'SEQUENCIA_DIAS',
  PONTUACAO_PERFEITA = 'PONTUACAO_PERFEITA'
}

/**
 * Níveis de raridade das conquistas
 */
export enum Raridade {
  BRONZE = 'BRONZE',
  PRATA = 'PRATA',
  OURO = 'OURO',
  PLATINA = 'PLATINA',
  DIAMANTE = 'DIAMANTE'
}

/**
 * Interface para conquista desbloqueada pelo aluno
 */
export interface ConquistaDesbloqueada extends Conquista {
  desbloqueadaEm: string;
  valorAoDesbloquear: number;
  visualizada: boolean;
}

/**
 * Estatísticas de conquistas do aluno
 */
export interface ConquistaStats {
  desbloqueadas: number;
  total: number;
  percentual: number;
  proximaConquista?: {
    nome: string;
    faltam: number;
    tipo: string;
  };
}

