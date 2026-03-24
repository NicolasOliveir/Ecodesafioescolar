import { Link } from '@tanstack/react-router';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Calendar, Check, PlayCircle } from 'lucide-react';
import { format } from 'date-fns';
import type {QuizModel} from "@/features/quizzes-feature";

// 1. Tipo de dado para o Quiz (visto pelo Aluno)
export type StudentQuiz = {
  id: string;
  title: string;
  description: string;
  deadline: Date | null;
  totalQuestions: number;
  status: 'PENDING' | 'COMPLETED';
  score?: number; // Pontuação, se estiver 'COMPLETED'
};

interface QuizCardProps {
  quiz: QuizModel;
}

export function QuizCard({ quiz }: QuizCardProps) {
  const isCompleted = quiz.status === 'COMPLETED';

  return (
    <Card>
      <CardHeader>
        <CardTitle>{quiz.titulo}</CardTitle>
        <CardDescription>{quiz.descricao}</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-wrap gap-2">
        <Badge variant="secondary">{quiz.totalPerguntas} Perguntas</Badge>
        {quiz.dataLimite && (
          <Badge variant="outline" className="flex items-center gap-1.5">
            <Calendar className="h-3 w-3" />
            Termina em: {format(quiz.dataLimite, 'dd/MM/yyyy')}
          </Badge>
        )}
      </CardContent>
      <CardFooter>
        {isCompleted ? (
          <Button variant="outline" asChild>
            <Link to="/quizzes/$quizId" params={{ quizId: quiz.id }}>
              <Check className="mr-2 h-4 w-4" />
              Ver Resultado (Ganhou {quiz.pontuacao} pontos de {quiz.pontos})
            </Link>
          </Button>
        ) : (
          <Button asChild>
            <Link to="/quizzes/$quizId" params={{ quizId: quiz.id }}>
              <PlayCircle className="mr-2 h-4 w-4" />
              Começar Quiz
            </Link>
          </Button>
        )}
      </CardFooter>
    </Card>
  );
}
