import { Button } from '@/components/ui/button';
import { ClientTable } from '@/components/ui/client-table/ClientTable';
import { createFileRoute, Link } from '@tanstack/react-router';
import { PlusCircle } from 'lucide-react';
import { columns } from './-components/quiz-columns';
import {useSession} from "@/features/auth-feature/contexts/useSession.tsx";
import {useGetQuizzesByTurma} from "@/features/quizzes-feature/hooks/use-get-quiz.ts";

export const Route = createFileRoute('/(app)/manage/quizzes/')({
  component: QuizzesPage,
});

function QuizzesPage() {
  const session = useSession();
  const turmas = session?.session.turmas?? [];
  const { data: quizzes, isLoading } = useGetQuizzesByTurma(turmas);

  return (
    <div>
      <div className="flex items-center justify-between py-4">
        <div>
          <h2 className="text-2xl font-bold">Quizzes</h2>
          <p className="text-muted-foreground">
            Crie e gerencie os quizzes para suas turmas.
          </p>
        </div>
        <Button asChild>
          {/* O link para a página de criação que já fizemos */}
          <Link to="/manage/quizzes/create">
            <PlusCircle className="mr-2 h-4 w-4" />
            Novo Quiz
          </Link>
        </Button>
      </div>

      <div className="rounded-md border">
        <ClientTable
          columns={columns}
          data={quizzes || []}
          isLoading={isLoading}
        />
      </div>
    </div>
  );
}
