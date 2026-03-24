import { Button } from '@/components/ui/button';
import { ClientTable } from '@/components/ui/client-table/ClientTable';
import { useQuery } from '@tanstack/react-query';
import { createFileRoute, Link } from '@tanstack/react-router';
import { PlusCircle } from 'lucide-react';
import { columns, type Challenge } from './-components/challenge-columns';
import { api } from '@/services/api';
import {useSession} from "@/features/auth-feature/contexts/useSession.tsx";

type DesafioDTO = {
  id: number;
  titulo: string;
  pontos: number;
  status: string;
};

const fetchChallengesApi = async (turmas: number[]): Promise<Challenge[]> => {
  console.log('Fetching challenges for turmas:', turmas);

  const params = new URLSearchParams();
  turmas.forEach(id => params.append('turmas', id.toString()));

  const response = await api.get<DesafioDTO[]>(`/desafios/turmas?${params.toString()}`);
  const data = response.data;
  console.log('Challenges received:', data);

  return data.map((desafio) => {
    let status: 'ATIVO' | 'ARQUIVADO';

    if (desafio.status === 'ATIVO') {
      status = 'ATIVO';
    } else {
      // Se for 'ARQUIVADO' ou qualquer outra string, força para 'ARQUIVADO'
      status = 'ARQUIVADO';
    }

    return {
      id: String(desafio.id),
      title: desafio.titulo,
      points: desafio.pontos,
      status: status,
      submissionsPending: 0,
    };
  });
};

export const Route = createFileRoute('/(app)/manage/challenges/')({
  component: ChallengesPage,
});

function ChallengesPage() {
  const { session } = useSession();
  const turmas = session?.turmas ?? [];

  const { data: challenges, isLoading } = useQuery({
    queryKey: ['challenges', turmas],
    queryFn: () => fetchChallengesApi(turmas),
    enabled: turmas.length > 0, // Only fetch if user has turmas
  });

  return (
    <div>
      <div className="flex items-center justify-between py-4">
        <div>
          <h2 className="text-2xl font-bold">Desafios</h2>
          <p className="text-muted-foreground">
            Crie e valide os desafios práticos.
          </p>
        </div>
        <Button asChild>
          <Link to="/manage/challenges/create">
            <PlusCircle className="mr-2 h-4 w-4" />
            Novo Desafio
          </Link>
        </Button>
      </div>
      <div className="rounded-md border">
        <ClientTable
          columns={columns}
          data={challenges || []}
          isLoading={isLoading}
        />
      </div>
    </div>
  );
}
