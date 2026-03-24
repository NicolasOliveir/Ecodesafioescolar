import { Button } from '@/components/ui/button';
import { ClientTable } from '@/components/ui/client-table/ClientTable';
// 1. Importar 'useQuery' (remover 'useState', 'useMutation', etc.)
import { useQuery } from '@tanstack/react-query';
// 2. Importar 'Link' do TanStack Router
import { Link } from '@tanstack/react-router';
import { PlusCircle } from 'lucide-react';
// 3. Importar 'columns' e 'Class' do arquivo de colunas
import { columns, type Class } from './class-columns';

// --- INÍCIO DA MODIFICAÇÃO (API REAL) ---
// 4. Importar 'api'
import { api } from '@/services/api';

// 5. Tipo de dado do DTO (o que vem do backend)
type TurmaDTO = {
  id_turma: number;
  nome: string;
  serie: string;
  ano_letivo: number;
  codigo_turma: string;
  id_Escola: number;
  // ...outros campos do DTO podem estar aqui
};

// 6. API Real para buscar turmas
const fetchClassesApi = async (): Promise<Class[]> => {
  console.log('Buscando turmas da API /turmas ...');
  const response = await api.get('/turmas');
  const data: TurmaDTO[] = response.data;

  // Mapeia o DTO (backend) para o tipo 'Class' (frontend)
  // Este mapeamento corresponde ao 'type Class' no seu arquivo de colunas
  return data.map((turma) => ({
    id: String(turma.id_turma),
    name: turma.nome,
    series: turma.serie,
    year: turma.ano_letivo,
    classCode: turma.codigo_turma,
    schoolId: String(turma.id_Escola),
  }));
};
// --- FIM DA MODIFICAÇÃO (API REAL) ---

export function ClassList() {
  // 7. Remover 'useState', 'useMutation', 'queryClient', etc.

  // Query para buscar as turmas
  const { data: classes, isLoading } = useQuery({
    queryKey: ['classes'],
    queryFn: fetchClassesApi, // Usa a função da API real
  });

  // 8. Remover 'handleCreateClass'

  return (
    <div>
      <div className="flex items-center justify-between py-4">
        <div>
          <h2 className="text-2xl font-bold">Turmas</h2>
          <p className="text-muted-foreground">
            Crie e gerencie as turmas da escola.
          </p>
        </div>

        {/* --- INÍCIO DA MODIFICAÇÃO (Botão) --- */}
        {/* 9. Remover o 'Dialog' (Modal) e substituí-lo por um 'Link' */}
        <Button asChild>
          {/* Este link aponta para a página de criação */}
          <Link to="/admin/classes/create">
            <PlusCircle className="mr-2 h-4 w-4" />
            Nova Turma
          </Link>
        </Button>
        {/* --- FIM DA MODIFICAÇÃO (Botão) --- */}
      </div>
      <ClientTable
        columns={columns} // Colunas do seu arquivo no Canvas
        data={classes || []} // Dados reais da API
        isLoading={isLoading}
      />
    </div>
  );
}
