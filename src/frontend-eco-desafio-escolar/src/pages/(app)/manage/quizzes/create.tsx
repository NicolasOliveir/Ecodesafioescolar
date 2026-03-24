import { createFileRoute, useNavigate } from '@tanstack/react-router';
import { toast } from 'sonner';
import type { InferType } from "yup";
import { quizSchema } from '@/schemas/quiz-schema';
import { Button } from '@/components/ui/button';
import { Form } from '@/components/ui/form';
import { Separator } from '@/components/ui/separator';
import { yupResolver } from "@hookform/resolvers/yup";
import { Check, PlusCircle } from 'lucide-react';
import { useFieldArray, useForm } from "react-hook-form";
import { IaCard } from "./-components/IaCard";
import { InformationField } from "./-components/InformationField";
import { QuestionField } from "./-components/QuestionField";
import { useCreateQuiz, useGenerateQuizWithAI } from '@/features/quizzes-feature';
import type { CreateQuizRequest } from '@/features/quizzes-feature';
import type { QuizAIRequest } from '@/features/quizzes-feature/hooks/use-quiz-ai-generator';
import { useQueryClient } from '@tanstack/react-query';
import { QUERY_KEYS } from '@/constants.ts';
import { useState } from 'react';

// Definição da Rota
export const Route = createFileRoute('/(app)/manage/quizzes/create')({
  component: CreateQuizPage,
});

// Tipo do formulário inferido do schema
type QuizFormData = InferType<typeof quizSchema>;

function CreateQuizPage() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  // Hook para criar quiz no backend
  const createQuizMutation = useCreateQuiz();

  // Hook para gerar quiz com IA
  const generateQuizAI = useGenerateQuizWithAI();

  // Estado para rastrear se o quiz foi gerado por IA
  const [criadoPorIA, setCriadoPorIA] = useState(false);

  const form = useForm<QuizFormData>({
    resolver: yupResolver(quizSchema),
    defaultValues: {
      title: '',
      description: '',
      deadline: undefined,
      questions: [],
      turmas: [],
    },
  });

  // Hook 'useFieldArray' para as PERGUNTAS
  const { fields: questionFields, append: appendQuestion, remove: removeQuestion } = useFieldArray({
    control: form.control,
    name: 'questions',
  });

  // Função para adicionar uma nova pergunta em branco
  const addNewQuestion = () => {
    appendQuestion({
      questionText: '',
      alternatives: [{ text: '' }, { text: '' }], // Começa com 2 alternativas
      correctAnswerIndex: 0, // Padrão
    });
  };

  // Função que chama a IA para gerar o quiz
  const handleGenerateAI = async (config: QuizAIRequest) => {
    try {
      const generatedQuiz = await generateQuizAI.mutateAsync({
        request: config,
        // turmaId: 1, // TODO: obter da sessão/contexto
      });

      // Marcar que o quiz foi criado por IA
      setCriadoPorIA(true);

      // Preencher o formulário com os dados gerados pela IA
      form.setValue('title', generatedQuiz.titulo);
      form.setValue('description', generatedQuiz.descricao || '');

      // Converter perguntas do backend para o formato do formulário
      const formattedQuestions = generatedQuiz.perguntas?.map((pergunta: any) => ({
        questionText: pergunta.enunciado,
        alternatives: pergunta.alternativas.map((alt: any) => ({ text: alt.texto })),
        correctAnswerIndex: pergunta.alternativas.findIndex((alt: any) => alt.correta),
      })) || [];

      form.setValue('questions', formattedQuestions);

      toast.success('Quiz gerado com sucesso!', {
        description: 'Revise as perguntas e clique em Salvar para criar o quiz.',
      });
    } catch (error: any) {
      console.error('Erro ao gerar quiz:', error);

      if (error.response?.status === 503) {
        toast.error('Serviço de IA indisponível', {
          description: 'A API Key do OpenAI não está configurada. Entre em contato com o administrador.',
        });
      } else {
        toast.error('Erro ao gerar quiz', {
          description: 'Não foi possível gerar o quiz com IA. Tente novamente.',
        });
      }
    }
  };

  // Função de submissão final
  const onSubmit = (data: QuizFormData) => {
    console.log('=== QUIZ SUBMIT INICIADO ===');
    console.log('Quiz Data Submitted:', data);

    // Validar se há perguntas
    if (!data.questions || data.questions.length === 0) {
      toast.error('Erro de validação', {
        description: 'O quiz deve ter pelo menos 1 pergunta.',
      });
      return;
    }

    // Converter dados do formulário para o formato do backend
    const quizRequest: CreateQuizRequest = {
      titulo: data.title,
      descricao: data.description || '',
      pontos: 100, // Você pode adicionar um campo no form para isso
      data_limite: data.deadline ? data.deadline.toISOString() : null,
      data_inicio: new Date().toISOString(),
      criado_por_ia: criadoPorIA,
      status: 'ACTIVE',
      turma_id: data.turmas && data.turmas.length > 0
        ? data.turmas.filter((id): id is number => id !== undefined)
        : undefined,

      // Converter perguntas
      perguntas: data.questions.map((question, index) => ({
        enunciado: question.questionText,
        tipo: 'multipla_escolha',
        ordem: index + 1,

        // Converter alternativas
        alternativas: question.alternatives.map((alt, altIndex) => ({
          texto: alt.text,
          correta: altIndex === question.correctAnswerIndex,
          ordem: altIndex + 1,
        })),
      })),
    };

    console.log('Quiz Request to Backend:', JSON.stringify(quizRequest, null, 2));

    // Enviar para o backend
    createQuizMutation.mutate(quizRequest, {
      onSuccess: (createdQuiz) => {
        console.log('Quiz criado com sucesso:', createdQuiz);
        toast.success('Quiz criado com sucesso!', {
          description: `Quiz "${createdQuiz.titulo}" foi criado com ${createdQuiz.totalPerguntas} perguntas.`,
        });
        queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.QUIZZES] });
        navigate({ to: '/manage/quizzes' });
      },
      onError: (error: any) => {
        console.error('=== ERRO AO CRIAR QUIZ ===');
        console.error('Error object:', error);
        console.error('Error response:', error?.response);
        console.error('Error data:', error?.response?.data);

        const errorMessage = error?.response?.data?.message || 'Não foi possível criar o quiz. Tente novamente.';

        toast.error('Erro ao criar quiz', {
          description: errorMessage,
        });
      },
    });
  };

  // Adicionar handler de erro de validação
  const onError = (errors: any) => {
    console.log('=== ERROS DE VALIDAÇÃO ===');
    console.log('Validation errors:', errors);

    toast.error('Erro de validação', {
      description: 'Por favor, verifique os campos do formulário.',
    });
  };

  return (
    <div className="container mx-auto max-w-4xl py-8">
      <h3 className="mb-6 text-2xl font-bold">Criar Novo Quiz</h3>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit, onError)} className="space-y-8">

          <IaCard
            handleGenerateAI={handleGenerateAI}
            isLoading={generateQuizAI.isPending}
          />

          <Separator />

          <InformationField form={form} />

          {/* 3. Container de Perguntas (usando useFieldArray) */}
          {questionFields.map((question, qIndex) => (
            <QuestionField
              key={question.id}
              control={form.control}
              qIndex={qIndex}
              removeQuestion={removeQuestion}
            />
          ))}

          {/* 4. Botão para Adicionar Pergunta */}
          <Button type="button" variant="outline" className="w-full" onClick={addNewQuestion}>
            <PlusCircle className="mr-2 h-4 w-4" />
            Adicionar Pergunta
          </Button>

          {/* 5. Botão de Criação do Quiz */}
          <Button
            type="submit"
            size="lg"
            className="w-full"
            disabled={form.formState.isSubmitting || createQuizMutation.isPending}
            onClick={() => {
              console.log('=== BOTÃO CLICADO ===');
              console.log('Form state:', form.formState);
              console.log('Form values:', form.getValues());
            }}
          >
            <Check className="mr-2 h-5 w-5" />
            {createQuizMutation.isPending ? 'Salvando...' : 'Salvar e Criar Quiz'}
          </Button>
        </form>
      </Form>
    </div>
  );
}