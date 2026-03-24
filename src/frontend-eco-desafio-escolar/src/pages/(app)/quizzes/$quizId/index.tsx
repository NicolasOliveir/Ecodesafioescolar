import {createFileRoute, useNavigate} from '@tanstack/react-router';
import {PageLoader} from '@/components/ui/PageLoader';
import {toast} from 'sonner';
import {QuizExecution} from './-components/QuizExecution';
import {useGetQuizById, useSubmitQuiz, useIniciarQuiz} from '@/features/quizzes-feature';
import {useSession} from "@/features/auth-feature/contexts/useSession.tsx";
import {useEffect, useState} from "react";
import {type QuizResultData, QuizResults} from "@/pages/(app)/quizzes/$quizId/-components/QuizResults.tsx";
import {
    getStudentQuizDetailedResult, transformAlunoRespostaDTOToQuizResult
} from "@/pages/(app)/manage/quizzes/$quizId/results/$studentId.tsx";

type QuizStatus = 'PENDING' | 'COMPLETED' | 'LOADING';

export const Route = createFileRoute('/(app)/quizzes/$quizId/')({
    component: QuizPage,
});

function QuizPage() {
    const {quizId} = Route.useParams();
    const navigate = useNavigate();
    const { session } = useSession();

    const [quizStatus, setQuizStatus] = useState<QuizStatus>('LOADING');
    const [quizResults, setQuizResults] = useState<QuizResultData | null>(null);

    const {data: quizData, isLoading} = useGetQuizById(quizId);
    const submitQuizMutation = useSubmitQuiz();
    const iniciarQuizMutation = useIniciarQuiz();

    // Iniciar o quiz automaticamente quando o componente montar
    useEffect(() => {
        const checkQuizStatus = async () => {
            if (!session?.id || !quizId) return;

            try {
                // Tenta buscar o resultado do quiz
                const resultData = await getStudentQuizDetailedResult(quizId, session?.id.toString());
                const transformedData = transformAlunoRespostaDTOToQuizResult(resultData);
                console.log('Resultado do quiz:', transformedData);

                setQuizResults(transformedData.quizResult);
                setQuizStatus('COMPLETED');
            } catch (error) {
                // Se não encontrar resultado, o quiz ainda não foi feito
                setQuizStatus('PENDING');

                // Iniciar o quiz
                iniciarQuizMutation.mutate({
                    alunoId: session.id,
                    quizId: Number(quizId)
                });
            }
        }
        checkQuizStatus();
    }, [session?.id, quizId]);

    const handleSubmitQuiz = (answers: Record<string, string>) => {
        const respostas: Record<number, number> = {};
        Object.entries(answers).forEach(([perguntaId, alternativaId]) => {
            respostas[Number(perguntaId)] = Number(alternativaId);
        });

        submitQuizMutation.mutate(
            {
                userId: session?.id || 0,
                quizId: Number(quizId),
                respostas,
            },
            {
                onSuccess: async (result) => {
                    toast.success('Quiz finalizado!', {
                        description: `Você acertou ${result.acertos} de ${result.totalPerguntas} perguntas. Pontuação: ${result.pontuacao}`,
                    });
                    try {
                        const resultData = await getStudentQuizDetailedResult(session?.id.toString(), quizId);
                        const transformedData = transformAlunoRespostaDTOToQuizResult(resultData);

                        setQuizResults(transformedData.quizResult);
                        setQuizStatus('COMPLETED');
                    } catch (error) {
                        console.error('Erro ao buscar resultados:', error);
                        await navigate({to: '/quizzes'});
                    }
                },
                onError: (error) => {
                    console.error('Erro ao submeter quiz:', error);
                    toast.error('Erro ao enviar quiz', {
                        description: 'Não foi possível enviar suas respostas. Tente novamente.',
                    });
                },
            }
        );
    };

    // Loading state
    if (isLoading || quizStatus === 'LOADING') {
        return <PageLoader />;
    }

    if (!quizData) {
        return <div>Quiz não encontrado</div>;
    }

    if (quizStatus === 'COMPLETED' && quizResults) {
        return (
            <div className="container mx-auto max-w-2xl py-8">
                <QuizResults results={quizResults} />
            </div>
        );
    }

    const quizExecutionData = {
        id: quizData.id,
        title: quizData.titulo,
        questions:
            quizData.perguntas?.map((pergunta) => ({
                id: pergunta.id || '',
                questionText: pergunta.enunciado,
                alternatives:
                    pergunta.alternativas?.map((alt) => ({
                        id: alt.id || '',
                        text: alt.texto,
                    })) || [],
            })) || [],
    };

    // --- Lógica de Renderização ---
    // Por enquanto, sempre renderiza execução já que não temos status de "COMPLETED" do backend
    return (
        <div className="container mx-auto max-w-2xl py-8">
            <QuizExecution
                quiz={quizExecutionData}
                isSubmitting={submitQuizMutation.isPending}
                onSubmit={(data) => handleSubmitQuiz(data.answers)}
            />
        </div>
    );

}

