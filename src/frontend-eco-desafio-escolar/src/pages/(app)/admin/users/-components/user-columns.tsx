'use client';

// 1. Importar 'Row' e 'ColumnDef'
import { type ColumnDef, type Row } from '@tanstack/react-table';
import { MoreHorizontal, KeyRound, Loader2, Eye, EyeOff } from 'lucide-react';
import { Link } from '@tanstack/react-router';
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

// 2. Importar hooks, api e toast
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from '@/services/api';
import { toast } from 'sonner';

// 3. Importar React, Form, Yup, etc., para o Modal
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { object, string, ref, type InferType } from 'yup';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { QUERY_KEYS } from '@/constants';

// 4. Este tipo é o que o frontend usará (correto)
export type User = {
  id: string; // Mapeado de 'id_usuario'
  loginId: string; // Mapeado de 'id_login'
  fullName: string; // Mapeado de 'nome'
  email: string; // Mapeado de 'email'
  role: string; // Mapeado de 'perfil'
};

// 5. Schema de validação para o modal de redefinição de senha
const resetPasswordSchema = object({
  password: string()
    .min(6, 'A senha deve ter pelo menos 6 caracteres')
    .required('A nova senha é obrigatória'),
  confirmPassword: string()
    .oneOf([ref('password')], 'As senhas não conferem')
    .required('Confirme a nova senha'),
});
type ResetPasswordFormData = InferType<typeof resetPasswordSchema>;

// --- Lógica de Ações (Editar, Excluir, Redefinir Senha) ---

// 6. API para DELETAR o usuário (DELETE /Usuario/:id)
const deleteUserApi = async (id: string) => {
  await api.delete(`/api/usuarios/${id}`);
  return true;
};

// 7. API para REDEFINIR SENHA (PATCH /login/:id)
const resetPasswordApi = async ({
  loginId,
  senha,
}: {
  loginId: string;
  senha: string;
}) => {
  console.log(`Enviando (PATCH) para /login/${loginId}`);
  await api.patch(`/login/${loginId}`, { senha });
  return true;
};

// 8. Componente de Ações para encapsular os hooks e o modal
function UserActions({ row }: { row: Row<User> }) {
  const queryClient = useQueryClient();
  const user = row.original;

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const form = useForm<ResetPasswordFormData>({
    resolver: yupResolver(resetPasswordSchema),
    defaultValues: { password: '', confirmPassword: '' },
  });

  // Mutação de Exclusão
  const deleteMutation = useMutation({
    mutationFn: deleteUserApi,
    onSuccess: () => {
      toast.success('Usuário excluído com sucesso!');
      queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.USUARIOS] });
    },
    onError: (error) => {
      toast.error('Erro ao excluir usuário', {
        description: (error as Error).message,
      });
    },
  });

  // Mutação de Redefinição de Senha
  const resetPasswordMutation = useMutation({
    mutationFn: resetPasswordApi,
    onSuccess: () => {
      toast.success('Senha redefinida com sucesso!');
      setIsModalOpen(false);
      form.reset();
    },
    onError: (error) => {
      toast.error('Erro ao redefinir a senha', {
        description: (error as Error).message,
      });
    },
  });

  // 9. Handler para o submit do modal - COM CONSOLE LOG
  const onSubmitModal = (data: ResetPasswordFormData) => {
    // 10. *** ESTE É O CONSOLE LOG QUE VOCÊ PEDIU ***
    console.log('--- DADOS ENVIADOS PARA REDEFINIÇÃO ---');
    console.log('user.loginId:', user.loginId);
    console.log(
      'Senha (se válida):',
      data.password.length > 0 ? 'OK' : 'FALHA',
    );
    console.log('---------------------------------------');
    // ***********************************************

    // Chama a mutação, assumindo que user.loginId é válido e não "undefined"
    resetPasswordMutation.mutate({
      loginId: user.loginId,
      senha: data.password,
    });
  };

  return (
    <>
      {/* O Dropdown Menu */}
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
            onClick={() => navigator.clipboard.writeText(user.id)}
          >
            Copiar ID do usuário
          </DropdownMenuItem>
          <DropdownMenuSeparator />

          {/* Link de Edição */}
          <DropdownMenuItem asChild>
            <Link to="/admin/users/edit/$userId" params={{ userId: user.id }}>
              Editar Usuário
            </Link>
          </DropdownMenuItem>

          {/* Botão de Redefinir Senha (abre o modal) */}
          <DropdownMenuItem
            onSelect={() => {
              setIsModalOpen(true);
            }}
          >
            Redefinir Senha
          </DropdownMenuItem>
          <DropdownMenuSeparator />

          {/* Ação de Excluir */}
          <DropdownMenuItem
            className="text-destructive focus:text-destructive"
            onSelect={(e) => {
              e.preventDefault();
              deleteMutation.mutate(user.id);
            }}
            disabled={deleteMutation.isPending}
          >
            {deleteMutation.isPending ? 'Excluindo...' : 'Excluir'}
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      {/* O Modal de Redefinir Senha */}
      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Redefinir Senha</DialogTitle>
            <DialogDescription>
              Você está redefinindo a senha para{' '}
              <strong>{user.fullName}</strong> ({user.email}).
            </DialogDescription>
          </DialogHeader>

          {/* Formulário de Nova Senha */}
          <Form {...form}>
            <form
              onSubmit={form.handleSubmit(onSubmitModal)}
              className="space-y-4"
            >
              <FormField
                control={form.control}
                name="password"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Nova Senha</FormLabel>
                    <FormControl>
                      <div className="relative">
                        <KeyRound className="text-muted-foreground absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2" />
                        <Input
                          type={showPassword ? 'text' : 'password'}
                          {...field}
                          className="pr-10 pl-10"
                          placeholder="••••••••"
                        />
                        <Button
                          type="button"
                          variant="ghost"
                          size="icon"
                          className="absolute top-1/2 right-1 h-7 w-7 -translate-y-1/2"
                          onClick={() => setShowPassword((p) => !p)}
                        >
                          {showPassword ? (
                            <EyeOff className="h-4 w-4" />
                          ) : (
                            <Eye className="h-4 w-4" />
                          )}
                        </Button>
                      </div>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="confirmPassword"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Confirmar Nova Senha</FormLabel>
                    <FormControl>
                      <div className="relative">
                        <KeyRound className="text-muted-foreground absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2" />
                        <Input
                          type={showPassword ? 'text' : 'password'}
                          {...field}
                          className="pl-10"
                          placeholder="••••••••"
                        />
                      </div>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <DialogFooter>
                <Button
                  variant="outline"
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                >
                  Cancelar
                </Button>
                <Button
                  type="submit"
                  disabled={resetPasswordMutation.isPending}
                >
                  {resetPasswordMutation.isPending && (
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  )}
                  Salvar Nova Senha
                </Button>
              </DialogFooter>
            </form>
          </Form>
        </DialogContent>
      </Dialog>
    </>
  );
}

// 9. Mapeamento dos perfis (Enum) para texto
const roleMap: { [key: string]: string } = {
  PROFESSOR: 'Professor',
  ADMINISTRADOR: 'Administrador',
  ALUNO: 'Aluno',
  GESTOR_ESCOLA: 'Gestor de Escola',
};

// 10. Definição das Colunas
export const columns: ColumnDef<User>[] = [
  {
    id: 'actions',
    size: 40,
    cell: ({ row }) => <UserActions row={row} />, // Usa o componente de ações
  }, // Coluna "Nome Completo"
  {
    accessorKey: 'fullName', // Corresponde ao 'type User'
    header: 'Nome Completo',
  }, // Coluna "Email"
  {
    accessorKey: 'email', // Corresponde ao 'type User'
    header: 'Email',
  }, // Coluna "Função (Role)"
  {
    accessorKey: 'role', // Corresponde ao 'type User'
    header: 'Função',
    cell: ({ row }) => {
      const role = row.getValue('role') as string;
      // Usa o 'roleMap' para exibir o texto correto
      const text = roleMap[role] || role;
      return <Badge variant="secondary">{text}</Badge>;
    },
  },
];
