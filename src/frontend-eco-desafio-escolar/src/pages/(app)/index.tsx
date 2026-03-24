import { createFileRoute, Link } from '@tanstack/react-router';

// shadcn/ui components
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';

// Icons from lucide-react
import { ClipboardList, Leaf, Star, Trophy, Users } from 'lucide-react';
import { useSession } from '@/features/auth-feature/contexts/useSession';
import {
  useNextChallenge,
  usePendingQuiz,
  useClassActivity,
  useDashboardStats,
  useGetPosition,
} from '@/features/dashboard-feature/hooks/use-dashboard-data';
import { useGetConquistaStats } from '@/features/conquistas-feature/hooks/use-get-conquistas';
import { generateAvatarFallback } from '@/lib/utils';

// Define a rota para /dashboard
export const Route = createFileRoute('/(app)/')({
  component: DashboardPage,
});

// Função auxiliar para calcular deadline
const getDeadline = (dataFim?: string) => {
  if (!dataFim) return 'Sem prazo';

  const fim = new Date(dataFim);
  const now = new Date();
  const diffMs = fim.getTime() - now.getTime();
  const diffDays = Math.ceil(diffMs / (1000 * 60 * 60 * 24));

  if (diffDays < 0) return 'Expirado';
  if (diffDays === 0) return 'Termina hoje';
  if (diffDays === 1) return 'Termina amanhã';
  return `Termina em ${diffDays} dias`;
};

// --- COMPONENTE DA PÁGINA ---

function DashboardPage() {
  const { session } = useSession();

  // Pegar ID da primeira turma (alunos têm pelo menos uma turma)
  const turmaId =
    session.turmas && session.turmas.length > 0 ? session.turmas[0] : null;

  // Buscar dados do backend
  const { data: nextChallenge, isLoading: loadingChallenge } = useNextChallenge(
    session.id,
  );
  const { data: pendingQuiz, isLoading: loadingQuiz } = usePendingQuiz(
    session.id,
  );
  const { data: classActivity, isLoading: loadingActivity } =
    useClassActivity(turmaId);
  const { data: stats } = useDashboardStats(session.id, turmaId);
  const { data: posicao } = useGetPosition(session.id, turmaId);
  const { data: conquistaStats } = useGetConquistaStats(session.id);

  // Usar pontos da sessão ou das stats
  const pontos = session.pontos || stats?.pontuacao || 0;
  const ranking = posicao || '-';
  const proximaConquista = stats?.proximaConquista || 1000;
  const progressPercentage = (pontos / proximaConquista) * 100;

  return (
    <div>
      <header className="mb-4 p-4">
        <h1 className="text-3xl font-bold">Olá, {session.nome}!</h1>
        <p className="text-muted-foreground">
          Bem-vindo(a) de volta ao seu QG ecológico.
        </p>
      </header>
      {/* Layout principal em grid responsivo */}
      <main className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Coluna Esquerda (ocupa 2 espaços no grid em telas grandes) */}
        <div className="space-y-6 lg:col-span-2">
          {/* Card do Próximo Desafio */}
          {loadingChallenge ? (
            <Card className="bg-accent border-accent">
              <CardContent className="py-8 text-center">
                <p className="text-muted-foreground">Carregando desafio...</p>
              </CardContent>
            </Card>
          ) : nextChallenge ? (
            <Card className="bg-accent border-accent">
              <CardHeader>
                <CardTitle className="text-accent-foreground flex items-center gap-2 text-2xl">
                  <Star className="h-6 w-6" />
                  Seu Próximo Desafio
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <h3 className="text-xl font-semibold">
                  {nextChallenge.titulo}
                </h3>
                <p className="text-muted-foreground">
                  {nextChallenge.descricao}
                </p>
                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <Badge variant="secondary" className="text-lg">
                    Vale {nextChallenge.pontos} pontos
                  </Badge>
                  <Link to="/challenges">
                    <Button size="lg">
                      <Leaf className="mr-2 h-5 w-5" />
                      Começar Agora!
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          ) : (
            <Card className="bg-accent border-accent">
              <CardContent className="py-8 text-center">
                <p className="text-muted-foreground">
                  Nenhum desafio disponível no momento. Volte em breve!
                </p>
              </CardContent>
            </Card>
          )}

          {/* Alerta de Quiz Pendente */}
          {!loadingQuiz && pendingQuiz && (
            <Alert>
              <ClipboardList className="h-4 w-4" />
              <AlertTitle className="font-semibold">
                Quiz disponível!
              </AlertTitle>
              <AlertDescription className="flex flex-wrap items-center justify-between gap-2">
                <span>
                  <strong>{pendingQuiz.titulo}</strong> -{' '}
                  {getDeadline(pendingQuiz.dataFim)}
                </span>
                <Link to="/quizzes">
                  <Button variant="secondary" size="sm">
                    Responder Agora
                  </Button>
                </Link>
              </AlertDescription>
            </Alert>
          )}
        </div>

        {/* Coluna Direita (ocupa 1 espaço no grid) */}
        <div className="space-y-6">
          {/* Card de Progresso */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Trophy className="h-5 w-5" />
                Meu Progresso
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="text-center">
                <p className="text-muted-foreground text-sm">Pontuação Total</p>
                <p className="text-5xl font-bold">{pontos}</p>
              </div>
              <div className="flex justify-around text-center">
                <div>
                  <p className="text-muted-foreground text-sm">Ranking</p>
                  <p className="text-2xl font-semibold">#{ranking}</p>
                </div>
              </div>
              <div>
                <p className="mb-2 text-sm font-medium">Próxima Conquista</p>
                <Progress value={progressPercentage} className="w-full" />
                <p className="text-muted-foreground mt-1 text-right text-xs">
                  {pontos} / {proximaConquista} pts
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Card: Conquistas */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Trophy className="h-5 w-5 text-yellow-500" />
                Conquistas
              </CardTitle>
            </CardHeader>
            <CardContent>
              {conquistaStats ? (
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">
                      Progresso
                    </span>
                    <span className="font-semibold">
                      {conquistaStats.desbloqueadas} / {conquistaStats.total}
                    </span>
                  </div>
                  <Progress value={conquistaStats.percentual} />
                  <Button
                    variant="outline"
                    className="w-full"
                    asChild
                  >
                    <Link to="/conquistas">
                      Ver Todas
                    </Link>
                  </Button>
                </div>
              ) : (
                <p className="text-sm text-muted-foreground text-center">
                  Carregando conquistas...
                </p>
              )}
            </CardContent>
          </Card>

          {/* Card: Atividade da Turma */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="h-5 w-5" />
                Atividade da Turma
              </CardTitle>
            </CardHeader>
            <CardContent>
              {loadingActivity ? (
                <p className="text-muted-foreground text-center text-sm">
                  Carregando...
                </p>
              ) : classActivity && classActivity.length > 0 ? (
                <ul className="space-y-4">
                  {classActivity.map((activity, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <Avatar className="h-9 w-9">
                        <AvatarFallback>
                          {generateAvatarFallback(activity.actor) || 'U'}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="text-sm">
                          <strong>{activity.actor}</strong> {activity.action}
                        </p>
                        <p className="text-muted-foreground text-xs">
                          {activity.time}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-muted-foreground text-center text-sm">
                  Nenhuma atividade recente
                </p>
              )}
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
