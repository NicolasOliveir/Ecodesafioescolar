import { Button } from '@/components/ui/button';
import { quizSchema } from '@/schemas/quiz-schema';
import { yupResolver } from '@hookform/resolvers/yup';
import { useQueryClient } from '@tanstack/react-query';
import { createFileRoute, useNavigate } from '@tanstack/react-router';
import { useFieldArray, useForm } from 'react-hook-form';
import { toast } from 'sonner';
import { type InferType } from 'yup';
import React from 'react';

// Icons
import { Form } from "@/components/ui/form";
import { Separator } from "@/components/ui/separator";
import { PlusCircle, Save } from 'lucide-react';
import { IaCard } from "../-components/IaCard";
import { InformationField } from "../-components/InformationField";
import { QuestionField } from "../-components/QuestionField";

// Hooks e types do backend
import { useGetQuizById } from '@/features/quizzes-feature/hooks/use-get-quiz-by-id';
import { useUpdateQuiz } from '@/features/quizzes-feature/hooks/use-update-quiz';
import type { QuizModel } from '@/features/quizzes-feature/interfaces/quiz.models.interface';
import type { UpdateQuizRequest } from '@/features/quizzes-feature/interfaces/quiz.dto.interfece';
import { PageLoader } from '@/components/ui/PageLoader';

// Tipo do formulário (o mesmo da criação)
type QuizFormData = InferType<typeof quizSchema>;

// --- Funções de Mapeamento ---

// Mapeia QuizModel (backend) para QuizFormData (formulário)
function mapQuizModelToFormData(quiz: QuizModel): QuizFormData {
  console.log('🔍 Mapeando QuizModel para FormData:', quiz);
  console.log('🔍 quiz.turmaId:', quiz.turmaId);

  const turmasIds = Array.isArray(quiz.turmaId)
    ? quiz.turmaId.map(id => Number(id))
    : [];

  console.log('🔍 turmasIds processados:', turmasIds);

  return {
    title: quiz.titulo,
    description: quiz.descricao,
    deadline: quiz.dataLimite || undefined,
    turmas: turmasIds,
    questions: quiz.perguntas?.map((pergunta) => {
      // Encontra o índice da alternativa correta
      const correctAnswerIndex = pergunta.alternativas?.findIndex(alt => alt.correta) ?? 0;

      return {
        questionText: pergunta.enunciado,
        alternatives: pergunta.alternativas?.map(alt => ({ text: alt.texto })) ?? [],
        correctAnswerIndex: correctAnswerIndex,
      };
    }) ?? [],
  } as QuizFormData;
}

// Mapeia QuizFormData (formulário) para UpdateQuizRequest (backend)
function mapFormDataToUpdateQuizRequest(formData: QuizFormData): UpdateQuizRequest {
  console.log('🔍 Mapeando FormData para UpdateQuizRequest:', formData);

  const payload = {
    titulo: formData.title,
    descricao: formData.description ?? '',
    pontos: 10, // TODO: Fazer isso configurável
    data_limite: formData.deadline ? formData.deadline.toISOString() : null,
    data_inicio: new Date().toISOString(),
    data_fim: null,
    criado_por_ia: false,
    status: 'PENDING',
    turma_id: (formData.turmas ?? []).filter((t): t is number => t !== undefined),
    perguntas: formData.questions?.map((question, index) => ({
      enunciado: question.questionText,
      tipo: 'multipla_escolha',
      ordem: index + 1,
      alternativas: question.alternatives?.map((alt, altIndex) => ({
        texto: alt.text,
        correta: altIndex === question.correctAnswerIndex,
        ordem: altIndex + 1,
      })) ?? [],
    })) ?? [],
  };

  console.log('🔍 Payload para backend:', payload);
  return payload;
}

// Definição da Rota (sem loader, vamos usar hook diretamente)
export const Route = createFileRoute('/(app)/manage/quizzes/$quizId/edit')({
  component: EditQuizPage,
});

function EditQuizPage() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { quizId } = Route.useParams();

  // Busca os dados do quiz do backend
  const { data: quizData, isLoading, error } = useGetQuizById(quizId);

  // Hook de atualização
  const updateQuizMutation = useUpdateQuiz();

  // O form só é inicializado quando os dados estão disponíveis
  const form = useForm<QuizFormData>({
    resolver: yupResolver(quizSchema),
    defaultValues: quizData ? mapQuizModelToFormData(quizData) : {
      title: '',
      description: '',
      deadline: undefined,
      turmas: [],
      questions: [],
    },
  });

  // Atualiza o form quando os dados chegam
  React.useEffect(() => {
    if (quizData) {
      const formData = mapQuizModelToFormData(quizData);
      form.reset(formData);
    }
  }, [quizData, form]);

  const { fields: questionFields, append: appendQuestion, remove: removeQuestion } = useFieldArray({
    control: form.control,
    name: 'questions',
  });

  const onSubmit = (data: QuizFormData) => {
    console.log('📤 Enviando dados do formulário:', data);
    const backendPayload = mapFormDataToUpdateQuizRequest(data);

    updateQuizMutation.mutate(
      { id: quizId, data: backendPayload },
      {
        onSuccess: () => {
          toast.success('Quiz atualizado com sucesso!');
          queryClient.invalidateQueries({ queryKey: ['quizzes'] });
          queryClient.invalidateQueries({ queryKey: ['quiz', quizId] });
          navigate({ to: '/manage/quizzes' });
        },
        onError: (error) => {
          toast.error('Erro ao atualizar quiz', { description: error.message });
          console.error('❌ Erro ao atualizar quiz:', error);
        },
      }
    );
  };

  const addNewQuestion = () => {
    appendQuestion({
      questionText: '',
      alternatives: [{ text: '' }, { text: '' }],
      correctAnswerIndex: 0,
    });
  };

  const handleGenerateAI = () => {
    // TODO: Implementar integração real com IA
    toast.info('Geração de quiz por IA', {
      description: 'Funcionalidade em desenvolvimento.',
    });
  };

  // Estados de loading e erro
  if (isLoading) {
    return <PageLoader />;
  }

  if (error) {
    return (
      <div className="container mx-auto max-w-4xl py-8">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-red-600">Erro ao carregar quiz</h2>
          <p className="text-muted-foreground mt-2">{error.message}</p>
          <Button onClick={() => navigate({ to: '/manage/quizzes' })} className="mt-4">
            Voltar para lista
          </Button>
        </div>
      </div>
    );
  }

  if (!quizData) {
    return (
      <div className="container mx-auto max-w-4xl py-8">
        <div className="text-center">
          <h2 className="text-2xl font-bold">Quiz não encontrado</h2>
          <Button onClick={() => navigate({ to: '/manage/quizzes' })} className="mt-4">
            Voltar para lista
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto max-w-4xl py-8">
      <h3 className="mb-6 text-2xl font-bold">Editar Quiz '{quizData.titulo}'</h3>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
          <IaCard handleGenerateAI={handleGenerateAI} />

          <Separator />

          <InformationField form={form} />

          {questionFields.map((question, qIndex) => (
            <QuestionField
              key={question.id}
              control={form.control}
              qIndex={qIndex}
              removeQuestion={removeQuestion}
            />
          ))}

          <Button type="button" variant="outline" className="w-full" onClick={addNewQuestion}>
            <PlusCircle className="mr-2 h-4 w-4" />
            Adicionar Pergunta
          </Button>

          <Button type="submit" size="lg" className="w-full" disabled={updateQuizMutation.isPending}>
            <Save className="mr-2 h-5 w-5" />
            {updateQuizMutation.isPending ? 'Salvando...' : 'Salvar Alterações'}
          </Button>
        </form>
      </Form>
    </div>
  );
}