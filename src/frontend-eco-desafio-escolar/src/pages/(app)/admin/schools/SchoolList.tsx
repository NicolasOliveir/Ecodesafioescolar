import { Button } from '@/components/ui/button';
import { ClientTable } from '@/components/ui/client-table/ClientTable';
import { useQuery } from '@tanstack/react-query';
import { Link } from '@tanstack/react-router';
import { PlusCircle } from 'lucide-react';

import { columns, type School } from './school-columns';
import { api } from '@/services/api';

type EscolaDTO = {
  codigo_escola: number;
  nome: string;
  cnpj: string;
  endereco: string;
  telefone: string;
};

const fetchSchoolsApi = async (): Promise<School[]> => {
  console.log('Buscando escolas da API (/escolas)...');
  const response = await api.get<EscolaDTO[]>('/escolas');
  const data = response.data;

  return data.map((school) => ({
    id: String(school.codigo_escola),
    name: school.nome,
    cnpj: school.cnpj,
    phone: school.telefone,
  }));
};

export function SchoolList() {
  // 6. Renomeie as variáveis e a query
  const { data: schools, isLoading } = useQuery({
    queryKey: ['schools'],
    queryFn: fetchSchoolsApi,
  });

  return (
    <div>
      <div className="flex items-center justify-between py-4">
        <div>
          <h1 className="text-2xl font-bold">Gerenciamento de Escolas</h1>
          <p className="text-muted-foreground">
            Liste, edite e crie novas escolas na plataforma.
          </p>
        </div>
        <Button asChild>
          <Link to="/admin/schools/create">
            <PlusCircle className="mr-2 h-4 w-4" />
            Nova Escola
          </Link>
        </Button>
      </div>
      <ClientTable
        columns={columns}
        data={schools || []}
        isLoading={isLoading}
      />
    </div>
  );
}
