import { useMutation } from '@tanstack/react-query';
import { api } from '@/services/api';
import { AI_GENERATION_TIMEOUT } from '@/constants';

export interface DesafioAIRequest {
  tema: string;
  nivelEnsino?: string;
  dificuldade?: string;
  tipoEvidencia?: string;
}

export interface DesafioDto {
  id?: number;
  titulo: string;
  descricao: string;
  instrucoes: string;
  pontos: number;
  tipo_evidencia: string;
  criadoPorIa?: boolean;
  status?: string;
}

async function generateDesafioWithAI(
  request: DesafioAIRequest,
  turmaId?: number
): Promise<DesafioDto> {
  const params = turmaId ? `?turmaId=${turmaId}` : '';
  const response = await api.post<DesafioDto>(
    `/desafios/generate-ai${params}`,
    request,
    {
      timeout: AI_GENERATION_TIMEOUT, // 5 minutes timeout for AI generation
    }
  );
  return response.data;
}

export function useGenerateDesafioWithAI() {
  return useMutation({
    mutationFn: ({
      request,
      turmaId,
    }: {
      request: DesafioAIRequest;
      turmaId?: number;
    }) => generateDesafioWithAI(request, turmaId),
  });
}

