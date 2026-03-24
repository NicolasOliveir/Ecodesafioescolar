import { createFileRoute } from '@tanstack/react-router';

// shadcn/ui components
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ClientTable } from '@/components/ui/client-table/ClientTable'; // Usando ClientTable

// Colunas e tipo para a tabela
import { columns, type StudentResult } from "../../-components/quiz-result-columns";

// Icons
import { Target, Users } from 'lucide-react';

// API
import { api } from '@/services/api';

// 1. Tipo de dados que o loader vai buscar para esta página
type QuizResultsProfessorData = {
  quizTitle: string;
  totalParticipants: number; // Quantos alunos deveriam fazer
  completedCount: number; // Quantos já fizeram
  averageScore: number; // Média de acertos (ex: 3.5)
  totalQuestions: number;
  studentResults: StudentResult[]; // Lista detalhada
};

// --- API Call ---
const fetchQuizResultsForProfessorApi = async (quizId: string): Promise<QuizResultsProfessorData> => {
  console.log('Buscando resultados do quiz para professor:', quizId);
  const response = await api.get(`/aluno-quiz/resultados/${quizId}`);
  return response.data;
};
// --- Fim da API ---

// Definição da Rota
export const Route = createFileRoute('/(app)/manage/quizzes/$quizId/results/')({
  // O loader busca os dados ANTES do componente renderizar
  loader: async ({ params, context: { queryClient } }) => {
    return queryClient.fetchQuery({
      queryKey: ['quizResultsProfessor', params.quizId],
      queryFn: () => fetchQuizResultsForProfessorApi(params.quizId),
    });
  },
  component: QuizResultsProfessorPage,
});

function QuizResultsProfessorPage() {
  // Pega os dados que o loader buscou
  const resultsData = Route.useLoaderData();

  // Calcula estatísticas adicionais
  const completionRate = resultsData.totalParticipants > 0
    ? (resultsData.completedCount / resultsData.totalParticipants) * 100
    : 0;
  const averagePercentage = resultsData.totalQuestions > 0
    ? (resultsData.averageScore / resultsData.totalQuestions) * 100
    : 0;

  return (
    <div className="container mx-auto py-8">
      <div className="mb-6">
        <h1 className="text-3xl font-bold">Resultados do Quiz</h1>
        <p className="text-xl text-muted-foreground">{resultsData.quizTitle}</p>
      </div>

      {/* Grid de Estatísticas Gerais */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 mb-8">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Participação</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {resultsData.completedCount} / {resultsData.totalParticipants}
            </div>
            <p className="text-xs text-muted-foreground">
              ({completionRate.toFixed(1)}% completaram)
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Média de Acertos</CardTitle>
            <Target className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {resultsData.averageScore.toFixed(1)} / {resultsData.totalQuestions}
            </div>
            <p className="text-xs text-muted-foreground">
              ({averagePercentage.toFixed(1)}% de acerto médio)
            </p>
          </CardContent>
        </Card>
        {/* Você pode adicionar mais cards de estatísticas aqui */}
      </div>

      {/* Tabela de Resultados Individuais */}
      <div>
        <h2 className="text-2xl font-semibold mb-4">Resultados por Aluno</h2>
        <div className="rounded-md border">
          <ClientTable
            columns={columns}
            data={resultsData.studentResults || []}
          // isLoading não é necessário aqui, pois os dados vêm do loader
          />
        </div>
      </div>
    </div>
  );
}