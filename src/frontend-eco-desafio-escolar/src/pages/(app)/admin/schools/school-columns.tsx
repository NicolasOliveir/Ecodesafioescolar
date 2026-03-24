'use client';

// 1. Importar 'Row' e 'ColumnDef'
import { type ColumnDef, type Row } from '@tanstack/react-table';
import { MoreHorizontal } from 'lucide-react';
import { Link } from '@tanstack/react-router';

// 2. Importar hooks, api e toast
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from '@/services/api';
import { toast } from 'sonner';

import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

// Tipo de dado (sem alteração)
export type School = {
  id: string;
  name: string;
  cnpj: string;
  phone: string;
};

// --- Componente de Ações Interno ---
// Colocamos a lógica de hooks aqui dentro
// para que 'useMutation' possa ser chamado com segurança.

function SchoolActions({ row }: { row: Row<School> }) {
  const school = row.original;
  const queryClient = useQueryClient();

  // 3. API de Exclusão
  const deleteSchoolApi = async (id: string) => {
    console.log(`Enviando (DELETE) para /escolas/${id}`);
    const response = await api.delete(`/escolas/${id}`);
    return response.data;
  };

  // 4. Mutação de Exclusão
  const deleteMutation = useMutation({
    mutationFn: deleteSchoolApi,
    onSuccess: () => {
      toast.success('Escola excluída com sucesso!');
      // Invalida a query 'schools' para forçar a atualização da tabela
      queryClient.invalidateQueries({ queryKey: ['schools'] });
    },
    onError: (error) => {
      toast.error('Falha ao excluir escola', {
        description: (error as Error).message,
      });
    },
  });

  // 5. Handler para o clique (com confirmação)
  const handleDelete = () => {
    deleteMutation.mutate(school.id);
  };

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
        <DropdownMenuItem
          onClick={() => navigator.clipboard.writeText(school.id)}
        >
          Copiar ID
        </DropdownMenuItem>
        <DropdownMenuSeparator />

        {/* Link de Edição (sem alteração) */}
        <DropdownMenuItem asChild>
          <Link
            to="/admin/schools/edit/$schoolId"
            params={{ schoolId: school.id }}
          >
            Editar
          </Link>
        </DropdownMenuItem>

        <DropdownMenuSeparator />

        {/* 6. Item de Exclusão com a lógica anexada */}
        <DropdownMenuItem
          className="text-destructive focus:text-destructive"
          onSelect={(e) => {
            e.preventDefault(); // Impede o menu de fechar sozinho
            handleDelete();
          }}
          disabled={deleteMutation.isPending} // Desabilita durante a exclusão
        >
          {deleteMutation.isPending ? 'Excluindo...' : 'Excluir'}
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

// --- Definição das Colunas ---
export const columns: ColumnDef<School>[] = [
  {
    id: 'actions',
    size: 40,
    // 7. Renderiza o componente de Ações
    cell: ({ row }) => <SchoolActions row={row} />,
  },
  {
    accessorKey: 'name',
    header: 'Nome da Escola',
    size: 300,
  },
  {
    accessorKey: 'cnpj',
    header: 'CNPJ',
  },
  {
    accessorKey: 'phone',
    header: 'Telefone',
  },
];
