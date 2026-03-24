import { createFileRoute } from '@tanstack/react-router';
import { useSession } from '@/features/auth-feature/contexts/useSession';
import {
  useGetConquistasAluno,
  useGetTodasConquistas,
  useGetConquistaStats
} from '@/features/conquistas-feature/hooks/use-get-conquistas';
import { ConquistaBadge } from '@/components/ui/ConquistaBadge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Trophy, Lock, CheckCircle } from 'lucide-react';
import { PageLoader } from '@/components/ui/PageLoader';
import {usePutConquistas} from "@/features/conquistas-feature/hooks/use-put-conquistas.ts";

export const Route = createFileRoute('/(app)/conquistas/')({
  component: ConquistasPage,
});

function ConquistasPage() {
  const { session } = useSession();

  // Buscar dados
  const { data: minhasConquistas, isLoading: loadingMinhas } =
    useGetConquistasAluno(session.id);
  const { data: todasConquistas, isLoading: loadingTodas } =
    useGetTodasConquistas();
  const { data: stats } = useGetConquistaStats(session.id);


  // Separar conquistas desbloqueadas e bloqueadas
  const conquistasDesbloqueadasIds = new Set(
    minhasConquistas?.map(c => c.id) ?? []
  );

  usePutConquistas(session?.id, conquistasDesbloqueadasIds.size > 0 ? Array.from(conquistasDesbloqueadasIds) : []);

  const desbloqueadas = todasConquistas?.filter(c =>
    conquistasDesbloqueadasIds.has(c.id)
  ) ?? [];

  const bloqueadas = todasConquistas?.filter(c =>
    !conquistasDesbloqueadasIds.has(c.id)
  ) ?? [];

    if (loadingMinhas || loadingTodas) {
        return <PageLoader />;
    }

  return (
    <div className="container mx-auto max-w-6xl py-8 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold flex items-center gap-2">
          <Trophy className="h-8 w-8 text-yellow-500" />
          Minhas Conquistas
        </h1>
        <p className="text-muted-foreground mt-1">
          Desbloqueie conquistas completando desafios e quizzes!
        </p>
      </div>

      {/* Estatísticas */}
      {stats && stats.percentual !== undefined && (
        <Card>
          <CardHeader>
            <CardTitle>Progresso Geral</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-2xl font-bold">
                  {stats.desbloqueadas ?? 0} / {stats.total ?? 0}
                </p>
                <p className="text-sm text-muted-foreground">
                  Conquistas Desbloqueadas
                </p>
              </div>
              <div className="text-right">
                <p className="text-2xl font-bold text-primary">
                  {stats.percentual.toFixed(1)}%
                </p>
                <p className="text-sm text-muted-foreground">
                  Completo
                </p>
              </div>
            </div>
            <Progress value={stats.percentual} className="h-3" />

            {/* Próxima Conquista */}
            {stats.proximaConquista && (
              <div className="bg-primary/10 rounded-lg p-4">
                <p className="text-sm font-semibold text-primary mb-1">
                  Próxima Conquista:
                </p>
                <p className="text-sm">
                  {stats.proximaConquista.nome} -
                  Faltam {stats.proximaConquista.faltam}
                </p>
              </div>
            )}
          </CardContent>
        </Card>
      )}

      {/* Tabs: Desbloqueadas / Bloqueadas / Todas */}
      <Tabs defaultValue="desbloqueadas">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="desbloqueadas">
            <CheckCircle className="mr-2 h-4 w-4" />
            Desbloqueadas ({desbloqueadas.length})
          </TabsTrigger>
          <TabsTrigger value="bloqueadas">
            <Lock className="mr-2 h-4 w-4" />
            Bloqueadas ({bloqueadas.length})
          </TabsTrigger>
          <TabsTrigger value="todas">
            Todas ({todasConquistas?.length ?? 0})
          </TabsTrigger>
        </TabsList>

        {/* Grid de Conquistas Desbloqueadas */}
        <TabsContent value="desbloqueadas">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mt-6">
            {desbloqueadas.length > 0 ? (
              desbloqueadas.map((conquista) => (
                <ConquistaBadge
                  key={conquista.id}
                  conquista={conquista}
                  desbloqueada={true}
                />
              ))
            ) : (
              <p className="col-span-full text-center text-muted-foreground py-8">
                Você ainda não desbloqueou nenhuma conquista.
                Continue completando desafios!
              </p>
            )}
          </div>
        </TabsContent>

        {/* Grid de Conquistas Bloqueadas */}
        <TabsContent value="bloqueadas">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mt-6">
            {bloqueadas.length > 0 ? (
              bloqueadas.map((conquista) => (
                <ConquistaBadge
                  key={conquista.id}
                  conquista={conquista}
                  desbloqueada={false}
                />
              ))
            ) : (
              <p className="col-span-full text-center text-muted-foreground py-8">
                Parabéns! Você desbloqueou todas as conquistas! 🎉
              </p>
            )}
          </div>
        </TabsContent>

        {/* Grid de Todas as Conquistas */}
        <TabsContent value="todas">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mt-6">
            {todasConquistas?.map((conquista) => (
              <ConquistaBadge
                key={conquista.id}
                conquista={conquista}
                desbloqueada={conquistasDesbloqueadasIds.has(conquista.id)}
              />
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}

