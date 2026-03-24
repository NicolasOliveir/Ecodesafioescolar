import { useSession } from '@/features/auth-feature/contexts/useSession';
import { TipoUsuario } from "@/features/auth-feature/interfaces/auth-models.interface";
import {
  useGetRankingByTurma,
  useGetRankingGeral,
  useGetTurmasByProfessor
} from "@/features/ranking-feature/hooks/use-get-ranking.ts";
import { createFileRoute } from '@tanstack/react-router';
import { useState } from 'react';
import { RankingAdminControls } from './-components/RankingAdminControls';
import { RankingList } from './-components/RankingList';
import { PodiumDisplay, type Top3Entry } from './-components/RankingPodium';


export const Route = createFileRoute('/(app)/ranking/')({
  component: RankingPage,
});

function RankingPage() {
  const { session } = useSession();
  console.log('Session Data:', session);
  const isProfessor = session.role === TipoUsuario.PROFESSOR;
  const isAluno = session.role === TipoUsuario.ALUNO;

  // período inicial: alunos sempre verão a turma; professores por padrão 'geral'
  const [selectedClassId, setSelectedClassId] = useState<number | null>(null);
  const [selectedPeriod, setSelectedPeriod] = useState<string>(isAluno ? 'turma' : 'geral');

  console.log('Session Data:', session);

  // Hooks chamados incondicionalmente, com enabled controlando requisições
  const { data: professorClasses } = useGetTurmasByProfessor(
    session.id,
    {
      enabled: isProfessor,
    }
  );

  // ranking da turma do aluno (apenas para aluno)
  // turmas é um array com 1 ou mais posições
  const turmaIdAluno =
    Array.isArray(session.turmas) && session.turmas.length > 0
      ? (session.turmas[0] as number)
      : null;

  console.log('Session:', session);
  console.log('Turma ID do Aluno:', turmaIdAluno);

  const { data: alunoTurmaRanking, isLoading: isLoadingAlunoTurma } = useGetRankingByTurma(
    turmaIdAluno,
    {
      enabled: isAluno && turmaIdAluno !== null,
    }
  );

  // ranking geral (apenas para professor quando 'geral' selecionado)
  const { data: rankingGeralData, isLoading: isLoadingGeral } = useGetRankingGeral(
    session.id,
    {
      enabled: isProfessor && selectedPeriod === 'geral',
    }
  );

  // ranking da turma selecionada pelo professor
  const { data: rankingTurmaData, isLoading: isLoadingTurma } = useGetRankingByTurma(
    selectedClassId,
    {
      enabled: isProfessor && selectedPeriod === 'turma' && selectedClassId !== null,
    }
  );

  // Determina o estado de carregamento e dados a mostrar conforme role
  let isLoading: boolean;
  let rankingData: any[] | undefined;

  if (isAluno) {
    isLoading = isLoadingAlunoTurma;
    rankingData = alunoTurmaRanking;
  } else {
    isLoading = selectedPeriod === 'turma' ? isLoadingTurma : isLoadingGeral;
    rankingData = selectedPeriod === 'turma' ? rankingTurmaData : rankingGeralData;
  }

  if (isLoading || !rankingData) {
    return (
      <div className="container mx-auto max-w-7xl py-8">
        <div className="flex items-center justify-center h-64">
          <p className="text-lg text-muted-foreground">Carregando ranking...</p>
        </div>
      </div>
    );
  }

  const top3 = rankingData.slice(0, 3) as Top3Entry[];
  const others = rankingData.slice(3);
  const baselinePoints = others.length > 0 ? others[0].points : 0;

  // Formatar turmas para o componente de controles (evita erro de tipo implícito)
  const formattedClasses =
    (professorClasses?.map((turma: any) => ({
      id: turma.id_turma.toString(),
      name: `${turma.nome_turma} - ${turma.serie}`,
    })) as { id: string; name: string; }[]) || [];

  return (
    <div className="container mx-auto max-w-7xl py-8">
      <div>
        <h1 className="text-3xl font-bold">Ranking de Sustentabilidade</h1>
        <p className="text-muted-foreground">
          Veja como você e seus colegas estão contribuindo para um mundo mais sustentável
        </p>
      </div>

      {isProfessor && (
        <RankingAdminControls
          classes={formattedClasses}
          onClassChange={(id: string | null) => setSelectedClassId(id ? Number(id) : null)}
          onPeriodChange={setSelectedPeriod}
        />
      )}

      <PodiumDisplay top3={top3} />
      <RankingList
        entries={others}
        highlightUserId={!isProfessor ? String(session.id) : undefined}
        baselinePoints={baselinePoints}
      />
    </div>
  );
}
