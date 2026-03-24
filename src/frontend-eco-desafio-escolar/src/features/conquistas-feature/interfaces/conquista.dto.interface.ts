import type { Conquista, ConquistaDesbloqueada, TipoConquista, Raridade } from './conquista.models.interface';

/**
 * DTO retornado pela API ao buscar conquistas
 */
export interface ConquistaDTO {
  id: number;
  nome: string;
  descricao: string;
  tipo: string;
  valorNecessario: number;
  icone: string;
  raridade: string;
  ativa: boolean;
  criadoEm: string;
  desbloqueadaEm?: string;
  visualizada?: boolean;
}

/**
 * Resposta da API de estatísticas
 */
export interface ConquistaStatsDTO {
  desbloqueadas: number;
  total: number;
  percentual: number;
}

/**
 * Converte DTO da API para modelo do frontend
 */
export function mapConquistaDTOToModel(dto: ConquistaDTO): Conquista | ConquistaDesbloqueada {
  const base = {
    id: dto.id,
    nome: dto.nome,
    descricao: dto.descricao,
    tipo: dto.tipo as TipoConquista,
    valorNecessario: dto.valorNecessario,
    icone: dto.icone,
    raridade: dto.raridade as Raridade,
    ativa: dto.ativa,
    criadoEm: dto.criadoEm,
  };

  // Se tem data de desbloqueio, é uma conquista desbloqueada
  if (dto.desbloqueadaEm) {
    return {
      ...base,
      desbloqueadaEm: dto.desbloqueadaEm,
      valorAoDesbloquear: 0,
      visualizada: dto.visualizada ?? false,
    } as ConquistaDesbloqueada;
  }

  return base as Conquista;
}

