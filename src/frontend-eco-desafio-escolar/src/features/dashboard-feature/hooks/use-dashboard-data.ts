 import { useQuery } from '@tanstack/react-query';
import { api } from '@/services/api';

// Tipos de resposta do backend
interface NextChallengeResponse {
  id: number;
  titulo: string;
  descricao: string;
  pontos: number;
  status: string;
}

interface PendingQuizResponse {
  id_quiz: number;
  titulo: string;
  dataInicio?: string;
  dataFim?: string;
  dataConclusao?: string;
}

// Hook para buscar o próximo desafio disponível
export function useNextChallenge(alunoId: number) {
  return useQuery({
    queryKey: ['next-challenge', alunoId],
    queryFn: async () => {
      const response = await api.get<NextChallengeResponse[]>(`/desafios/usuario/${alunoId}`);
      // Retorna o primeiro desafio disponível (status ATIVO)
      const available = response.data.find(d => d.status === 'ATIVO');
      return available || null;
    },
    enabled: !!alunoId,
  });
}

// Hook para buscar quiz pendente
export function usePendingQuiz(alunoId: number) {
  return useQuery({
    queryKey: ['pending-quiz', alunoId],
    queryFn: async () => {
      const response = await api.get<PendingQuizResponse[]>(`/aluno-quiz/disponiveis/${alunoId}`);
      // Retorna o primeiro quiz disponível
      return response.data[0] || null;
    },
    enabled: !!alunoId,
  });
}

// Hook para buscar atividades recentes da turma
export function useClassActivity(turmaId: number | null) {
  return useQuery({
    queryKey: ['class-activity', turmaId],
    queryFn: async () => {
      // Por enquanto, vamos buscar do ranking da turma
      // Isso pode ser ajustado quando houver um endpoint específico
      const response = await api.get<any[]>(`/ranking/turma/${turmaId}`);
      // Transformar em atividades (mock temporário)
      return response.data.slice(0, 3).map(aluno => ({
        actor: aluno.nome || 'Aluno',
        action: `está em ${aluno.posicao}º lugar com ${aluno.pontuacao} pontos`,
        time: 'hoje',
      }));
    },
    enabled: !!turmaId,
  });
}

// Hook para buscar estatísticas do dashboard
export function useDashboardStats(alunoId: number, turmaId: number | null) {
  return useQuery({
    queryKey: ['dashboard-stats', alunoId, turmaId],
    queryFn: async () => {
      // Buscar ranking da turma para pegar posição do aluno
      if (!turmaId) {
        return {
          pontuacao: 0,
          ranking: 0,
          proximaConquista: 1000,
        };
      }

      const response = await api.get<any[]>(`/ranking/turma/${turmaId}`);
      const alunoRanking = response.data.find(r => r.id_usuario === alunoId);

      return {
        pontuacao: alunoRanking?.pontuacao || 0,
        ranking: alunoRanking?.posicao || 0,
        proximaConquista: 1000, // Pode ser ajustado baseado em regras de conquista
      };
    },
    enabled: !!alunoId && !!turmaId,
  });
}

export function useGetPosition(alunoId: number, turmaId: number | null) {
    return useQuery({
            queryKey: ['position', alunoId, turmaId],
            queryFn: async() => {
                const response = await api.get<number>(`/ranking/posicao/${alunoId}/${turmaId}`);
                return response.data;
            },
        enabled: !!alunoId && !!turmaId
        }
    )
}
