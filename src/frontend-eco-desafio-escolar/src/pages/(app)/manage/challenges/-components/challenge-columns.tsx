'use client';

import { Link } from '@tanstack/react-router';
// 1. Importar 'Row' e 'ColumnDef'
import { type ColumnDef, type Row } from '@tanstack/react-table';
import {
 Check,
 Edit,
 MoreHorizontal,
  Trash, // 2. Adicionar ícone de Lixeira
} from 'lucide-react';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
 DropdownMenu,
 DropdownMenuContent,
 DropdownMenuItem,
 DropdownMenuLabel,
 DropdownMenuSeparator,
 DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

// 3. Importar hooks, api e toast
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from '@/services/api';
import { toast } from 'sonner';

// 1. Defina o tipo de dado para o Desafio (conforme a ChallengeList)
export type Challenge = {
 id: string;
 title: string;
 points: number;
 submissionsPending: number; // Simulado
 status: 'ATIVO' | 'ARQUIVADO';
};


// --- Lógica de Ações (Editar e Excluir) ---
const deleteChallengeApi = async (id: string) => {
  console.log(`Enviando (DELETE) para /desafios/${id}`);
  await api.delete(`/desafios/${id}`); // Endpoint do backend
  return true;
}

// Componente separado para poder usar hooks
function ChallengeActions({ row }: { row: Row<Challenge> }) {
  const queryClient = useQueryClient();
  const challenge = row.original;

  // Mutação de Exclusão
  const deleteMutation = useMutation({
    mutationFn: deleteChallengeApi,
    onSuccess: () => {
      toast.success('Desafio excluído com sucesso!');
      queryClient.invalidateQueries({ queryKey: ['challenges'] }); // Atualiza a tabela
    },
    onError: (error) => {
      toast.error('Erro ao excluir desafio', { description: (error as Error).message });
    }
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
        <DropdownMenuLabel>Ações do Desafio</DropdownMenuLabel>
        
        {/* Link para Validar Envios (corrigido) */}
        <DropdownMenuItem asChild>
          <Link
            to="/manage/challenges/validate/$challengeId"
            params={{ challengeId: challenge.id }}
          >
            <Check className="mr-2 h-4 w-4" />
            Validar Envios
          </Link>
        </DropdownMenuItem>

        {/* Link para Editar (corrigido) */}
        <DropdownMenuItem asChild>
          <Link
            to="/manage/challenges/edit/$challengeId"
            params={{ challengeId: challenge.id }}
          >
            <Edit className="mr-2 h-4 w-4" />
            Editar
          </Link>
        </DropdownMenuItem>
        <DropdownMenuSeparator />

        {/* --- INÍCIO DA MODIFICAÇÃO (Excluir) --- */}
        {/* 4. Ação de Excluir */}
        <DropdownMenuItem
          className="text-destructive focus:text-destructive"
          onSelect={(e) => {
            e.preventDefault();
            deleteMutation.mutate(challenge.id);
          }}
          disabled={deleteMutation.isPending}
        >
          {/* 5. Ícone e texto atualizados */}
          {deleteMutation.isPending ? (
            'Excluindo...'
          ) : (
            <>
              <Trash className="mr-2 h-4 w-4" />
              Excluir
            </>
          )}
        </DropdownMenuItem>
        {/* --- FIM DA MODIFICAÇÃO --- */}
        
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
// --- Fim da Lógica de Ações ---


export const columns: ColumnDef<Challenge>[] = [
 // 2. Coluna "Ações"
 {
  id: 'actions',
  size: 40,
  cell: ({ row }) => <ChallengeActions row={row} />, // Renderiza o componente de ações
 },

 // Coluna "Título do Desafio"
 {
  accessorKey: 'title',
  header: 'Título',
 },

 // Coluna "Pontos"
 {
  accessorKey: 'points',
  header: 'Pontos',
 },

 // Coluna "Status"
 {
  accessorKey: 'status',
  header: 'Status',
  cell: ({ row }) => {
   const status = row.getValue('status') as string;
   const variant = status === 'ATIVO' ? 'default' : 'secondary';
   return <Badge variant={variant}>{status}</Badge>;
  },
 },
];