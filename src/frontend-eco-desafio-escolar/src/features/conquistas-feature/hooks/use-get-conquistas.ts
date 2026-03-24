import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from '@/services/api';
import { COOKIE_NAMES, QUERY_KEYS } from '@/constants';
import Cookies from 'js-cookie';
import type {
  ConquistaDTO,
  ConquistaStatsDTO
} from '../interfaces/conquista.dto.interface';
import type {
  Conquista,
  ConquistaDesbloqueada,
  ConquistaStats
} from '../interfaces/conquista.models.interface';

// Importar função de mapeamento
import { mapConquistaDTOToModel as mapper } from '../interfaces/conquista.dto.interface';

/**
 * Hook para buscar todas as conquistas disponíveis no sistema
 */
export function useGetTodasConquistas() {
  return useQuery({
    queryKey: [QUERY_KEYS.CONQUISTAS, 'todas'],
    queryFn: async () => {
      const token = Cookies.get(COOKIE_NAMES.SESSION_TOKEN);
      if (!token) throw new Error('No session token found');

      const response = await api.get<ConquistaDTO[]>('/conquistas', {
        headers: { Authorization: `Bearer ${token}` },
      });

      return response.data.map(mapper) as Conquista[];
    },
    staleTime: 1000 * 60 * 60, // 1 hora
  });
}

/**
 * Hook para buscar conquistas de um aluno específico
 */
export function useGetConquistasAluno(alunoId: number) {
  return useQuery({
    queryKey: [QUERY_KEYS.CONQUISTAS, 'aluno', alunoId],
    queryFn: async () => {
      const token = Cookies.get(COOKIE_NAMES.SESSION_TOKEN);
      if (!token) throw new Error('No session token found');

      const response = await api.get<ConquistaDTO[]>(
        `/conquistas/aluno/${alunoId}`,
        { headers: { Authorization: `Bearer ${token}` } }
      );

      return response.data.map(mapper) as ConquistaDesbloqueada[];
    },
    enabled: !!alunoId,
    staleTime: 0, // Sempre buscar dados frescos
  });
}

/**
 * Hook para buscar conquistas não visualizadas (para notificações)
 */
export function useGetConquistasNaoVisualizadas(alunoId: number) {
  return useQuery({
    queryKey: [QUERY_KEYS.CONQUISTAS, 'nao-visualizadas', alunoId],
    queryFn: async () => {
      const token = Cookies.get(COOKIE_NAMES.SESSION_TOKEN);
      if (!token) throw new Error('No session token found');

      const response = await api.get<ConquistaDTO[]>(
        `/conquistas/aluno/${alunoId}/nao-visualizadas`,
        { headers: { Authorization: `Bearer ${token}` } }
      );

      return response.data.map(mapper) as ConquistaDesbloqueada[];
    },
    enabled: !!alunoId,
    refetchInterval: 30000, // Verificar a cada 30 segundos
    staleTime: 0, // Sempre buscar dados frescos
  });
}

/**
 * Hook para buscar estatísticas de conquistas do aluno
 */
export function useGetConquistaStats(alunoId: number) {
  return useQuery({
    queryKey: [QUERY_KEYS.CONQUISTAS, 'stats', alunoId],
    queryFn: async () => {
      const token = Cookies.get(COOKIE_NAMES.SESSION_TOKEN);
      if (!token) throw new Error('No session token found');

      const response = await api.get<ConquistaStatsDTO>(
        `/conquistas/aluno/${alunoId}/estatisticas`,
        { headers: { Authorization: `Bearer ${token}` } }
      );

      return {
        ...response.data,
        proximaConquista: undefined,
      } as ConquistaStats;
    },
    enabled: !!alunoId,
    staleTime: 1000 * 30, // 30 segundos
  });
}

/**
 * Hook para marcar conquista como visualizada
 */
export function useMarcarConquistaVisualizada() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (conquistaId: number) => {
      const token = Cookies.get(COOKIE_NAMES.SESSION_TOKEN);
      if (!token) throw new Error('No session token found');

      await api.put(
        `/conquistas/${conquistaId}/visualizar`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );
    },
    onSuccess: () => {
      // Invalidar queries relacionadas para atualizar UI
      queryClient.invalidateQueries({
        queryKey: [QUERY_KEYS.CONQUISTAS]
      });
    },
  });
}

