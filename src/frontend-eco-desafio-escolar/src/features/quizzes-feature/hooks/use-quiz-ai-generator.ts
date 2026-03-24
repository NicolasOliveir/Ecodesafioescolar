import { useMutation } from '@tanstack/react-query';
import { api } from '@/services/api';
import { AI_GENERATION_TIMEOUT } from '@/constants';
import type { QuizDto } from '../interfaces/quiz.dto.interface';

export interface QuizAIRequest {
  tema: string;
  nivelEnsino?: string;
  dificuldade?: string;
  numeroPerguntas?: number;
}

async function generateQuizWithAI(
  request: QuizAIRequest,
  turmaId?: number
): Promise<QuizDto> {
  const params = turmaId ? `?turmaId=${turmaId}` : '';
  const response = await api.post<QuizDto>(
    `/quizzes/generate-ai${params}`,
    request,
    {
      timeout: AI_GENERATION_TIMEOUT, // 5 minutes timeout for AI generation
    }
  );
  return response.data;
}

export function useGenerateQuizWithAI() {
  return useMutation({
    mutationFn: ({ request, turmaId }: { request: QuizAIRequest; turmaId?: number }) =>
      generateQuizWithAI(request, turmaId),
  });
}

