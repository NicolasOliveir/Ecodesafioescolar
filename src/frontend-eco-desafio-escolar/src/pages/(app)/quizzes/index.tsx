import { useMemo } from 'react'
import { createFileRoute } from '@tanstack/react-router'

import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { PageLoader } from '@/components/ui/PageLoader'
import { QuizCard} from './-components/QuizCard'
import {type QuizModel} from "@/features/quizzes-feature";
import {useGetQuizzesDisponiveis, useGetQuizzesConcluidos} from "@/features/quizzes-feature/hooks";
import {useSession} from "@/features/auth-feature/contexts/useSession.tsx";

export const Route = createFileRoute('/(app)/quizzes/')({
  component: StudentQuizPage,
})

function StudentQuizPage() {
    const {session} = useSession();
    console.log(session);
    const alunoId = session?.id;

    // Buscar quizzes usando os novos hooks
    const { data: quizzesDisponiveis, isLoading: loadingDisponiveis } = useGetQuizzesDisponiveis(alunoId);
    const { data: quizzesConcluidos, isLoading: loadingConcluidos } = useGetQuizzesConcluidos(alunoId);

    // Converter AlunoQuizResponse para QuizModel
    const available: QuizModel[] = useMemo(() => {
        if (!quizzesDisponiveis) return [];
        return quizzesDisponiveis.map(aq => ({
            id: aq.quizId.toString(),
            titulo: aq.quizTitulo,
            descricao: aq.quizDescricao,
            pontos: aq.quizPontos,
            status: aq.status === 'PENDING' ? 'PENDING' : 'ACTIVE',
            criadoPorIa: false, 
            perguntas: [],
            pontuacao: aq.pontuacao,
            dataLimite: null, 
            dataInicio: null, 
            dataFim: null, 
            criadoEm: aq.dataAlocacao ? new Date(aq.dataAlocacao) : undefined,
            atualizadoEm: aq.dataAlocacao ? new Date(aq.dataAlocacao) : undefined,
        }));
    }, [quizzesDisponiveis]);

    const completed: QuizModel[] = useMemo(() => {
        if (!quizzesConcluidos) return [];
        return quizzesConcluidos.map(aq => ({
            id: aq.quizId.toString(),
            titulo: aq.quizTitulo,
            descricao: aq.quizDescricao,
            pontos: aq.quizPontos,
            status: 'COMPLETED',
            criadoPorIa: false, 
            perguntas: [],
            pontuacao: aq.pontuacao,
            dataLimite: null, 
            dataInicio: aq.dataInicio ? new Date(aq.dataInicio) : null,
            dataFim: aq.dataConclusao ? new Date(aq.dataConclusao) : null,
            criadoEm: aq.dataAlocacao ? new Date(aq.dataAlocacao) : undefined,
            atualizadoEm: aq.dataConclusao ? new Date(aq.dataConclusao) : (aq.dataAlocacao ? new Date(aq.dataAlocacao) : undefined),
        }));
    }, [quizzesConcluidos]);


    if (loadingDisponiveis || loadingConcluidos) {
        return <PageLoader />
    }

  return (
    <div className="container mx-auto max-w-4xl py-8">
      <div className="mb-6">
        <h1 className="text-3xl font-bold">Meus Quizzes</h1>
        <p className="text-muted-foreground">
          Responda os quizzes dentro do prazo e ganhe pontos!
        </p>
      </div>

      <Tabs defaultValue="available">
        <TabsList className="mb-4">
          <TabsTrigger value="available">Disponíveis ({available.length})</TabsTrigger>
          <TabsTrigger value="completed">Concluídos ({completed.length})</TabsTrigger>
        </TabsList>

        <TabsContent value="available">
          <div className="grid gap-4 md:grid-cols-2">
            {available.length > 0 ? (
              available.map((quiz) => <QuizCard key={quiz.id} quiz={quiz} />)
            ) : (
              <p>Nenhum quiz disponível no momento.</p>
            )}
          </div>
        </TabsContent>

        <TabsContent value="completed">
          <div className="grid gap-4 md:grid-cols-2">
            {completed.length > 0 ? (
              completed.map((quiz) => <QuizCard key={quiz.id} quiz={quiz} />)
            ) : (
              <p>Você ainda não completou nenhum quiz.</p>
            )}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}