import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { cn, generateAvatarFallback } from '@/lib/utils';
import { Link, useParams } from '@tanstack/react-router';
import { type ColumnDef } from '@tanstack/react-table';
import { Eye, MoreHorizontal } from 'lucide-react';

// 1. Defina o tipo de dado para o resultado de UM aluno
export type StudentResult = {
  studentId: string;
  studentName: string;
  avatarUrl?: string;
  score: number; // Número de acertos
  totalQuestions: number;
  status: 'COMPLETED' | 'PENDING'; // Se o aluno completou ou não
};

function useCurrentQuizId() {
  try {
    // Tenta pegar o quizId dos parâmetros da rota atual
    // Ajuste o nome do parâmetro se for diferente na sua definição de rota
    const { quizId } = useParams({
      from: '/(app)/manage/quizzes/$quizId/results/',
    });
    return quizId;
  } catch (e) {
    console.error('Erro ao obter quizId dos parâmetros:', e);
    return undefined; // Retorna undefined se não encontrar
  }
}

export const columns: ColumnDef<StudentResult>[] = [
  {
    id: 'actions',
    size: 40,
    cell: ({ row }) => {
      const result = row.original;
      const quizId = useCurrentQuizId(); // Pega o quizId do contexto da rota

      // Só mostra a opção de ver detalhes se o quiz foi completado e temos o quizId
      const canViewDetails = result.status === 'COMPLETED' && quizId;

      return (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="h-8 w-8 p-0">
              <span className="sr-only">Abrir menu</span>
              <MoreHorizontal className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuLabel>Ações</DropdownMenuLabel>
            {canViewDetails ? (
              <DropdownMenuItem asChild>
                <Link
                  to="/manage/quizzes/$quizId/results/$studentId"
                  params={{ quizId: quizId!, studentId: result.studentId }} // Link para a revisão individual
                >
                  <Eye className="mr-2 h-4 w-4" />
                  Revisar Respostas
                </Link>
              </DropdownMenuItem>
            ) : (
              <DropdownMenuItem disabled>
                <Eye className="mr-2 h-4 w-4" />
                (Aluno não completou)
              </DropdownMenuItem>
            )}
            {/* Adicione outras ações se necessário */}
          </DropdownMenuContent>
        </DropdownMenu>
      );
    },
  },
  // Coluna "Aluno" (Nome + Avatar)
  {
    accessorKey: 'studentName',
    header: 'Aluno',
    cell: ({ row }) => {
      const student = row.original;
      return (
        <div className="flex items-center gap-3">
          <Avatar className="h-8 w-8">
            <AvatarImage src={student.avatarUrl} alt={student.studentName} />
            <AvatarFallback>
              {generateAvatarFallback(student.studentName) || 'U'}
            </AvatarFallback>
          </Avatar>
          <span className="font-medium">{student.studentName}</span>
        </div>
      );
    },
  },
  // Coluna "Pontuação"
  {
    id: 'score',
    header: 'Pontuação',
    accessorFn: (row) => `${row.score} / ${row.totalQuestions}`, // Exibe "3 / 5"
    cell: ({ row }) => {
      const result = row.original;
      const percentage = (result.score / result.totalQuestions) * 100;
      let colorClass = 'bg-blue-100 text-blue-800'; // Cor padrão
      if (percentage >= 70) {
        colorClass = 'bg-green-100 text-green-800';
      } else if (percentage < 50) {
        colorClass = 'bg-red-100 text-red-800';
      }

      return (
        <Badge className={cn('w-fit', colorClass)}>
          {result.score} / {result.totalQuestions}
        </Badge>
      );
    },
  },
  // Coluna "Status"
  {
    accessorKey: 'status',
    header: 'Status',
    cell: ({ row }) => {
      const status = row.getValue('status') as string;
      if (status === 'COMPLETED') {
        return <Badge variant="default">Concluído</Badge>;
      }
      return <Badge variant="secondary">Pendente</Badge>;
    },
  },
];
