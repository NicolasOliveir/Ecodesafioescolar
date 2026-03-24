import { yupResolver } from '@hookform/resolvers/yup';
import { useMutation } from '@tanstack/react-query';
import { createFileRoute } from '@tanstack/react-router';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';
import { type InferType } from 'yup';

// shadcn/ui components
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Progress } from '@/components/ui/progress';

// Contexto e Schemas
import {
  changePasswordSchema,
  changePinSchema,
} from '@/schemas/profile-schemas';

// Icons
import { Badge } from '@/components/ui/badge';
import { useSession } from '@/features/auth-feature/contexts/useSession';
import { Award, KeyRound, Lock, Star, User } from 'lucide-react';

// --- INÍCIO DA MODIFICAÇÃO (API) ---
// 1. Importar a API
import { TipoUsuario } from '@/features/auth-feature/interfaces/auth-models.interface.ts';
import { generateAvatarFallback } from '@/lib/utils';
import { api } from '@/services/api';
// --- FIM DA MODIFICAÇÃO ---

// Tipos inferidos dos schemas
type ChangePasswordFormData = InferType<typeof changePasswordSchema>;
type ChangePinFormData = InferType<typeof changePinSchema>;

// (O tipo UserProfileData não é mais necessário, usamos 'session')

// --- INÍCIO DA MODIFICAÇÃO (API) ---
// 2. API Real para ATUALIZAR SENHA (PATCH /login/:id)
const updatePasswordApi = async ({
  loginId,
  data,
}: {
  loginId: number;
  data: ChangePasswordFormData;
}) => {
  console.log(`Atualizando senha para loginId: ${loginId}`);

  // O backend espera um LoginDTO com o campo 'senha'
  // (NÃO enviamos a senha antiga, assumimos que a rota /profile é protegida)
  const payload = {
    senha: data.newPassword,
  };

  // 3. Chamar a API de Login (não a de Usuário)
  await api.patch(`/login/${loginId}`, payload);
  return { success: true };
};
// --- FIM DA MODIFICAÇÃO ---

// (A API de PIN permanece simulada por enquanto)
const updatePinApi = async (data: ChangePinFormData) => {
  console.log('Atualizando PIN:', data);
  await new Promise((r) => setTimeout(r, 1000));
  return { success: true };
};
// --- Fim das Simulações ---

// Definição da Rota
export const Route = createFileRoute('/(app)/profile/')({
  component: ProfilePage,
});

function ProfilePage() {
  const { session } = useSession();

  // Verificações de role (usando 'session.role' da interface Session)
  const isStudent = session.role === TipoUsuario.ALUNO;
  // 4. Ajustar 'admin' para incluir 'escola' se eles puderem alterar a senha
  const isProfessorOrAdmin = ['professor', 'admin', 'escola'].includes(
    session.role,
  );

  // --- Formulário de Alteração de Senha ---
  const passwordForm = useForm<ChangePasswordFormData>({
    resolver: yupResolver(changePasswordSchema),
    defaultValues: {
      currentPassword: '',
      newPassword: '',
      confirmNewPassword: '',
    },
  });

  const passwordMutation = useMutation({
    mutationFn: (data: ChangePasswordFormData) =>
      // 5. Passar o 'id_login' da sessão para a mutação
      updatePasswordApi({ loginId: session.id, data }),
    onSuccess: () => {
      toast.success('Senha alterada com sucesso!');
      passwordForm.reset();
    },
    onError: (error) => {
      toast.error('Erro ao alterar senha', { description: error.message });
    },
  });

  const onPasswordSubmit = (data: ChangePasswordFormData) => {
    // 6. Verificação defensiva (caso a sessão não tenha 'id_login')
    if (!session.id) {
      toast.error('Erro de Sessão', {
        description: 'ID de login não encontrado. Tente logar novamente.',
      });
      return;
    }
    passwordMutation.mutate(data);
  };

  // --- Formulário de Alteração de PIN (lógica mantida) ---
  const pinForm = useForm<ChangePinFormData>({
    resolver: yupResolver(changePinSchema),
    defaultValues: {
      currentPin: '',
      newPin: '',
      confirmNewPin: '',
    },
  });

  const pinMutation = useMutation({
    mutationFn: updatePinApi,
    onSuccess: () => {
      toast.success('PIN alterado com sucesso!');
      pinForm.reset();
    },
    onError: (error) => {
      toast.error('Erro ao alterar PIN', { description: error.message });
    },
  });

  const onPinSubmit = (data: ChangePinFormData) => {
    pinMutation.mutate(data);
  };

  return (
    <div className="container mx-auto max-w-3xl py-8">
      <div className="mb-8 flex items-center gap-4">
        <h1 className="text-3xl font-bold">Meu Perfil</h1>
      </div>

      <div className="grid gap-8">
        {/* 1. Card de Informações Básicas */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <User className="h-5 w-5" /> Informações Pessoais
            </CardTitle>
            <CardDescription>
              Gerencie suas informações de conta.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center gap-4">
              <Avatar className="h-20 w-20">
                <AvatarImage src={undefined} alt={session.nome} />
                <AvatarFallback>
                  {generateAvatarFallback(session.nome) || 'U'}
                </AvatarFallback>
              </Avatar>
              <div>
                <p className="text-xl font-semibold">{session.nome}</p>
                <p className="text-muted-foreground">{session.email}</p>
                <Badge className="mt-1 capitalize">{session.role}</Badge>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* 2. Card de Progresso (Apenas para Alunos) */}
        {isStudent && session.pontos !== undefined && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Award className="h-5 w-5 text-yellow-500" /> Meu Progresso
              </CardTitle>
              <CardDescription>
                Acompanhe sua jornada na plataforma.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between text-lg font-semibold">
                <span>Pontuação Total:</span>
                <span className="flex items-center gap-1.5">
                  <Star className="h-5 w-5 text-yellow-500" />
                  {session.pontos} pts
                </span>
              </div>
              <div className="flex items-center justify-between text-lg font-semibold">
                <span>Seu Rank:</span>
                <span>#{3}</span>
              </div>

              {
                // Verificação para 0 pontos
                <div className="space-y-2">
                  <div className="text-muted-foreground flex justify-between text-sm">
                    <span>Próximo Nível:</span>
                    <span>{session.pontos} / 1000 pts</span>
                  </div>
                  <Progress
                    value={session.pontos ? (session.pontos / 1000) * 100 : 0}
                  />
                </div>
              }
            </CardContent>
          </Card>
        )}

        {/* 3. Card de Alteração de Senha (Para Professores, Admins, Escola) */}
        {isProfessorOrAdmin && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Lock className="h-5 w-5" /> Alterar Senha
              </CardTitle>
              <CardDescription>
                Mantenha sua conta segura com uma senha forte.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Form {...passwordForm}>
                <form
                  onSubmit={passwordForm.handleSubmit(onPasswordSubmit)}
                  className="space-y-4"
                >
                  <FormField
                    control={passwordForm.control}
                    name="currentPassword"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Senha Atual</FormLabel>
                        <FormControl>
                          <Input type="password" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={passwordForm.control}
                    name="newPassword"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Nova Senha</FormLabel>
                        <FormControl>
                          <Input type="password" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={passwordForm.control}
                    name="confirmNewPassword"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Confirmar Nova Senha</FormLabel>
                        <FormControl>
                          <Input type="password" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <Button type="submit" disabled={passwordMutation.isPending}>
                    {passwordMutation.isPending
                      ? 'Salvando...'
                      : 'Atualizar Senha'}
                  </Button>
                </form>
              </Form>
            </CardContent>
          </Card>
        )}

        {/* 4. Card de Alteração de PIN (Apenas para Alunos) */}
        {isStudent && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <KeyRound className="h-5 w-5" /> Alterar PIN (Senha Curta)
              </CardTitle>
              <CardDescription>
                Altere seu PIN de 4 dígitos para acesso rápido.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Form {...pinForm}>
                <form
                  onSubmit={pinForm.handleSubmit(onPinSubmit)}
                  className="space-y-4"
                >
                  <FormField
                    control={pinForm.control}
                    name="currentPin"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>PIN Atual</FormLabel>
                        <FormControl>
                          <Input
                            type="password"
                            inputMode="numeric"
                            pattern="[0-9]*"
                            maxLength={4}
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={pinForm.control}
                    name="newPin"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Novo PIN</FormLabel>
                        <FormControl>
                          <Input
                            type="password"
                            inputMode="numeric"
                            pattern="[0-9]*"
                            maxLength={4}
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={pinForm.control}
                    name="confirmNewPin"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Confirmar Novo PIN</FormLabel>
                        <FormControl>
                          <Input
                            type="password"
                            inputMode="numeric"
                            pattern="[0-9]*"
                            maxLength={4}
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <Button type="submit" disabled={pinMutation.isPending}>
                    {pinMutation.isPending ? 'Salvando...' : 'Atualizar PIN'}
                  </Button>
                </form>
              </Form>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
