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

// --- INÍCIO DA CORREÇÃO (Tipo) ---
// 3. Defina o tipo de dado para a Turma (baseado no DTO)
export type Class = {
  id: string; // Mapeado de 'id_turma'
  name: string; // Mapeado de 'nome'
  series: string; // Mapeado de 'serie'
  year: number; // Mapeado de 'ano_letivo'
  classCode: string; // Mapeado de 'codigo_turma'
  schoolId: string; // Mapeado de 'id_Escola'
};
// --- FIM DA CORREÇÃO (Tipo) ---

// --- Lógica de Ações (Editar/Excluir) ---
const deleteClassApi = async (id: string) => {
  console.log(`Enviando (DELETE) para /turmas/${id}`);
  await api.delete(`/turmas/${id}`); // Endpoint do backend de Turma
  return true;
};

// Componente separado para poder usar hooks
function ClassActions({ row }: { row: Row<Class> }) {
  const queryClient = useQueryClient();
  const turma = row.original; // Agora 'turma' é do tipo 'Class'

  const deleteMutation = useMutation({
    mutationFn: deleteClassApi,
    onSuccess: () => {
      toast.success('Turma excluída com sucesso!');
      queryClient.invalidateQueries({ queryKey: ['classes'] }); // Invalida o cache de 'classes'
    },
    onError: (error) => {
      toast.error('Erro ao excluir turma', {
        description: (error as Error).message,
      });
    },
  });

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" className="h-8 w-8 p-0">
          <span className="sr-only">Abrir menu</span>
          <MoreHorizontal className="h-4 w-4" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuLabel>Ações da Turma</DropdownMenuLabel>

        {/* Link de Edição (Corrigido) */}
        <DropdownMenuItem asChild>
          <Link
            to="/admin/classes/edit/$classId" // Rota correta
            params={{ classId: turma.id }} // ID correto
          >
            Editar Turma
          </Link>
        </DropdownMenuItem>

        <DropdownMenuSeparator />

        {/* Botão de Excluir (Corrigido) */}
        <DropdownMenuItem
          className="text-destructive focus:text-destructive"
          onSelect={(e) => {
            e.preventDefault();
            deleteMutation.mutate(turma.id);
          }}
          disabled={deleteMutation.isPending}
        >
          {deleteMutation.isPending ? 'Excluindo...' : 'Excluir Turma'}
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
// --- Fim da Lógica de Ações ---

// --- INÍCIO DA CORREÇÃO (Colunas) ---
// 4. Exportar colunas do tipo 'Class'
export const columns: ColumnDef<Class>[] = [
  {
    id: 'actions',
    size: 40,
    // 5. Usar o componente de ações corrigido
    cell: ({ row }) => <ClassActions row={row} />,
  }, // 6. Usar os campos corretos do 'type Class'
  {
    accessorKey: 'name',
    header: 'Nome da Turma',
  },
  {
    accessorKey: 'series',
    header: 'Série',
  },
  {
    accessorKey: 'year',
    header: 'Ano Letivo',
  },
  {
    accessorKey: 'classCode',
    header: 'Código',
  },
];
// --- FIM DA CORREÇÃO (Colunas) ---
