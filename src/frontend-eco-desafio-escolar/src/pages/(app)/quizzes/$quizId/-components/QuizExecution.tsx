import { yupResolver } from '@hookform/resolvers/yup';
import { useForm } from 'react-hook-form';

// 1. Importe o novo schema de submissão
import {
  createQuizSubmissionSchema,
  type QuizSubmissionFormData,
} from '@/schemas/quiz-submission-schema';

// shadcn/ui components (os mesmos)
import { Button } from '@/components/ui/button';
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Progress } from '@/components/ui/progress';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Separator } from '@/components/ui/separator';

// Icons (os mesmos)
import { Send } from 'lucide-react';

// Tipos de dados que este componente espera (os mesmos)
type QuizQuestion = {
  id: string;
  questionText: string;
  alternatives: { id: string; text: string }[];
};
export type QuizExecutionData = {
  id: string;
  title: string;
  questions: QuizQuestion[];
};

// Props do Componente (os mesmos)
interface QuizExecutionProps {
  quiz: QuizExecutionData;
  onSubmit: (data: QuizSubmissionFormData) => void;
  isSubmitting: boolean;
}

export function QuizExecution({
  quiz,
  onSubmit,
  isSubmitting,
}: QuizExecutionProps) {
  // 2. Crie o schema dinamicamente com base nos IDs das perguntas do quiz
  const questionIds = quiz.questions.map((q) => q.id);
  const submissionSchema = createQuizSubmissionSchema(questionIds);

  // 3. Crie os `defaultValues` com chaves vazias para o formulário
  const defaultAnswers = quiz.questions.reduce(
    (acc, q) => {
      acc[q.id] = ''; // Valor inicial vazio para cada resposta
      return acc;
    },
    {} as Record<string, string>,
  );

  const form = useForm<QuizSubmissionFormData>({
    // 4. Use o yupResolver com o schema dinâmico
    resolver: yupResolver(submissionSchema),
    defaultValues: {
      answers: defaultAnswers,
    },
  });

  // Monitora quantas perguntas foram respondidas para a barra de progresso (a mesma lógica)
  const answers = form.watch('answers');
  const answeredCount = Object.values(answers).filter(Boolean).length;
  const progress = (answeredCount / quiz.questions.length) * 100;

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        {/* ... (Restante do JSX é idêntico) ... */}
        <div className="space-y-4">
          <Progress value={progress} className="w-full" />
          <CardHeader className="p-0">
            <CardTitle className="text-2xl">{quiz.title}</CardTitle>
            <CardDescription>
              Responda todas as {quiz.questions.length} perguntas.
            </CardDescription>
          </CardHeader>
        </div>

        <Separator />

        <div className="space-y-10">
          {quiz.questions.map((question, index) => (
            <FormField
              key={question.id}
              control={form.control}
              name={`answers.${question.id}`} // Ex: "answers.q1"
              render={({ field }) => (
                <Card className="p-4">
                  <FormItem className="space-y-3">
                    <FormLabel className="text-lg font-semibold">
                      {index + 1}. {question.questionText}
                    </FormLabel>
                    <FormControl>
                      <RadioGroup
                        onValueChange={field.onChange}
                        value={field.value}
                        className="flex flex-col space-y-2"
                      >
                        {question.alternatives.map((alt) => (
                          <FormItem
                            key={alt.id}
                            className="hover:bg-muted/50 has-checked:border-primary flex items-center space-y-0 space-x-3 rounded-md border p-4 transition-colors"
                          >
                            <FormControl>
                              <RadioGroupItem value={alt.id} />
                            </FormControl>
                            <FormLabel className="font-normal">
                              {alt.text}
                            </FormLabel>
                          </FormItem>
                        ))}
                      </RadioGroup>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                </Card>
              )}
            />
          ))}
        </div>

        <Button
          type="submit"
          size="lg"
          className="w-full"
          disabled={isSubmitting}
        >
          <Send className="mr-2 h-5 w-5" />
          {isSubmitting ? 'Enviando...' : 'Finalizar e Enviar Respostas'}
        </Button>
      </form>
    </Form>
  );
}
