import { createFileRoute, Link } from '@tanstack/react-router';

// Reutilizamos o componente de resultados
import { PageLoader } from '@/components/ui/PageLoader';
import { Button } from '@/components/ui/button';

// Icons
import { StudentIdentifier } from "@/components/StudentIdentifier";
import { QuizResults, type QuizResultData } from "@/pages/(app)/quizzes/$quizId/-components/QuizResults";
import { ArrowLeft } from 'lucide-react';
import {api} from "@/services/api.ts";

type StudentResultApiResponse = {
    student: {
        id: string;
        name: string;
        email: string;
        avatarUrl?: string;
    };
    quizResult: QuizResultData;
};

export type AlternativaDTO = {
    id_alternativa_quiz: number;
    texto: string;
    correta: boolean;
    ordem: number;
    pergunta_quiz_id: number;
};

export type PerguntaDTO = {
    id_pergunta_quiz: number;
    enunciado: string;
    tipo: string;
    ordem: number;
    quiz_id: number;
    alternativas: AlternativaDTO[];
    created_at: string;
};

export type RespostaDTO = {
    perguntaId: number;
    textoPergunta: string;
    alternativaEscolhidaId: number;
    textoAlternativaEscolhida: string;
    correta: boolean;
    pontosObtidos: number;
    alternativaCorretaId: number;
    textoAlternativaCorreta: string;
};

export type AlunoRespostaDTO = {
    aluno_id: number;
    aluno_nome: string;
    aluno_email: string;
    quiz_nome: string;
    pontuacao: number;
    acertos: number;
    total_perguntas: number;
    perguntas: PerguntaDTO[];
    respostas: RespostaDTO[];
};


export const transformAlunoRespostaDTOToQuizResult = (
    data: AlunoRespostaDTO
): StudentResultApiResponse => {
    console.log('Dados recebidos:', data);

    return {
        student: {
            id: data.aluno_id.toString(),
            name: data.aluno_nome,
            email: data.aluno_email,
            avatarUrl: `https://api.dicebear.com/7.x/lorelei/svg?seed=${data.aluno_nome}`,
        },
        quizResult: {
            quizTitle: data.quiz_nome,
            score: data.acertos,
            totalQuestions: data.total_perguntas,
            pointsGained: data.pontuacao,
            questions: data.perguntas.map(pergunta => {
                const resposta = data.respostas.find(r => r.perguntaId === pergunta.id_pergunta_quiz);

                return {
                    id: pergunta.id_pergunta_quiz.toString(),
                    questionText: pergunta.enunciado,
                    alternatives: pergunta.alternativas.map(alt => ({
                        id: alt.id_alternativa_quiz.toString(),
                        text: alt.texto,
                    })),
                    userAnswerId: resposta?.alternativaEscolhidaId?.toString() || '',
                    correctAnswerId: resposta?.alternativaCorretaId?.toString() || '',
                };
            }),
        }
    };
};



export const getStudentQuizDetailedResult = async (
    quizId: string,
    studentId: string
): Promise<AlunoRespostaDTO> => {
    const response = await api.get<AlunoRespostaDTO>(
        `/aluno-quiz/resultados/${quizId}/${studentId}`
    );
    return response.data;
};

export const fetchStudentQuizResultApi =
    async (quizId: string, studentId: string): Promise<StudentResultApiResponse> => {
    const data = await getStudentQuizDetailedResult(quizId, studentId);
    return transformAlunoRespostaDTOToQuizResult(data);
};
// --- Fim da Simulação ---

export const Route = createFileRoute('/(app)/manage/quizzes/$quizId/results/$studentId')({
    // O loader agora busca a resposta combinada
    loader: async ({ params, context: { queryClient } }) => {
        return queryClient.fetchQuery({
            queryKey: ['studentQuizDetailedResult', params.quizId, params.studentId],
            queryFn: () => fetchStudentQuizResultApi(params.quizId, params.studentId),
        });
    },
    component: StudentQuizDetailedResultsPage,
});
function StudentQuizDetailedResultsPage() {
    // 3. Pega os dados combinados do loader
    const { student, quizResult } = Route.useLoaderData();
    const { quizId } = Route.useParams();

    if (!quizResult || !student) {
        return <PageLoader />;
    }

    return (
        <div className="container mx-auto max-w-2xl py-8 space-y-6">
            {/* Botão Voltar e Título */}
            <div className="flex items-center gap-4">
                <Button variant="ghost" size="icon" asChild>
                    <Link to="/manage/quizzes/$quizId/results" params={{ quizId }}>
                        <ArrowLeft className="h-5 w-5" />
                    </Link>
                </Button>
                <div>
                    <h1 className="text-3xl font-bold">Revisão de Respostas</h1>
                    <p className="text-xl text-muted-foreground">{quizResult.quizTitle}</p>
                </div>
            </div>

            {/* 4. O Identificador do Aluno! */}
            <StudentIdentifier
                name={student.name}
                email={student.email}
                avatarUrl={student.avatarUrl}
            />

            {/* Reutiliza o componente QuizResults (sem alterações aqui) */}
            <QuizResults results={quizResult} />

            {/* Botão de voltar no final */}
            <Button variant="outline" className="w-full mt-8" asChild>
                <Link to="/manage/quizzes/$quizId/results" params={{ quizId }}>
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    Voltar para Resultados do Quiz
                </Link>
            </Button>
        </div>
    );
}