import { useEffect } from 'react';
import { createFileRoute, useNavigate } from '@tanstack/react-router';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import {object, string, date, array, type InferType } from 'yup';
import { toast } from 'sonner';

// Componentes UI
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
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  AtSign,
  User,
  Calendar,
  Building2,
  Users,
  Save,
  ArrowLeft,
} from 'lucide-react';
import { PageLoader } from '@/components/ui/PageLoader'; // Supondo que exista

// Hooks e Componentes das Features
import {
    useGetSchools
} from '@/features/admin-users-feature/schools-feature/hooks/use-get-schools';
import {
    useGetClassByUser,
    useGetClassesBySchool
} from '@/features/admin-users-feature/classes-feature/hooks/use-get-classes';
import { MultipleClassSelector } from '@/features/admin-users-feature/classes-feature/components/MultipleClassSelector';
import { api } from '@/services/api';
import {useSession} from "@/features/auth-feature/contexts/useSession.tsx";

// --- Definição da Rota ---
export const Route = createFileRoute('/(app)/admin/users/edit/$userId')({
  component: EditUserPage,
});

// --- Validação (Yup) - Similar ao Create, mas talvez sem senha ---
const schema = object({
  role: string()
    .oneOf(['PROFESSOR', 'ADMINISTRADOR', 'ALUNO', 'GESTOR_ESCOLA'])
    .required('O perfil é obrigatório'),
  fullName: string().required('O nome completo é obrigatório'),
  email: string().email('Email inválido').required('O email é obrigatório'),
  data_nascimento: date()
    .required('A data de nascimento é obrigatória')
    .max(new Date()),
  id_escola: string().required('A escola é obrigatória'),
  id_turma: string().nullable().when('role', {
    is: (val: string) => val === 'ALUNO',
    then: (schema) => schema.required('A turma é obrigatória para alunos'),
    otherwise: (schema) => schema.notRequired(),
  }),
  id_turmas: array().of(string().required()).when('role', {
    is: (val: string) => val === 'PROFESSOR',
    then: (schema) =>
      schema.min(1, 'Selecione ao menos uma turma'),
    otherwise: (schema) => schema.notRequired(),
  }),
});

type FormData = InferType<typeof schema>;

// --- Hook para Buscar Usuário (Pode ser extraído para um arquivo separado) ---
const useGetUserById = (userId: string) => {
  return useQuery({
    queryKey: ['user', userId],
    queryFn: async () => {
      const { data } = await api.get(`/api/usuarios/${userId}`);
      console.log(data)
      return data;
    },
    enabled: !!userId,
  });
};

// --- Hook para Atualizar Usuário (Pode ser extraído) ---
const useUpdateUser = (userId: string) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: any) => {
      const { data: response } = await api.put(`/api/usuarios/${userId}`, data);
      return response;
    },
    onSuccess: () => {
      toast.success('Usuário atualizado com sucesso!');
      queryClient.invalidateQueries({ queryKey: ['user', userId] });
      queryClient.invalidateQueries({ queryKey: ['users'] }); // Invalida a lista
    },
    onError: (error: any) => {
      toast.error('Erro ao atualizar usuário', {
        description: error.message || 'Ocorreu um erro inesperado.',
      });
    },
  });
};

function EditUserPage() {
  const { userId } = Route.useParams();
  const navigate = useNavigate();

  const session = useSession();
  const isGestorEscola = session.session.role === 'GESTOR_ESCOLA';

  // 1. Buscar dados do usuário
  const {
    data: userData,
    isLoading: isLoadingUser,
    isError,
  } = useGetUserById(userId);

  // 2. Configurar o Form
  const form = useForm<FormData>({
    resolver: yupResolver(schema),
    defaultValues: {
      role: 'PROFESSOR',
      fullName: '',
      email: '',
      data_nascimento: undefined,
      id_escola: '',
      id_turma: '',
      id_turmas: [],
    },
  });

  // 3. Preencher o Form quando os dados chegarem
  useEffect(() => {
    if (userData) {
      console.log('Dados do usuário recebidos:', userData);

      const formData = {
        role: userData.perfil,
        fullName: userData.nome,
        email: userData.email,
        data_nascimento: userData.data_nascimento
          ? new Date(userData.data_nascimento)
          : undefined,
        id_escola: userData.escola_id ? String(userData.escola_id) : '',
        id_turmas: userData.turmas
          ? userData.turmas.map((t: any) => String(t.id || t))
          : [],
        id_turma: userData.turma_id ? String(userData.turma_id) : '',
      };
      
      console.log('Dados do formulário sendo preenchidos:', formData);
      form.reset(formData);
    }
  }, [userData, form]);

    const selectedRole = form.watch('role');
    const selectedSchoolId = form.watch('id_escola');

  // Hooks de dados auxiliares (Escolas e Turmas)
  const { data: schools, isLoading: isLoadingSchools } = useGetSchools();
  
  // Usar o selectedSchoolId OU o escola_id do userData como fallback
  const schoolIdToFetch = selectedSchoolId || (userData?.escola_id ? String(userData.escola_id) : undefined);
  
  const { data: classes, isLoading: isLoadingClasses } =
    useGetClassesBySchool(schoolIdToFetch);

  // Buscar a turma atual do usuário para alunos
  const shouldFetchClassByUser = selectedRole === 'ALUNO' && !!userId;
  const { data: classByUser, isLoading: isLoadingClassByUser } = useGetClassByUser(
    shouldFetchClassByUser ? Number(userId) : undefined
  );

  // Preencher a turma quando os dados chegarem (apenas para alunos)
  useEffect(() => {
    if (classByUser && selectedRole === 'ALUNO' && classByUser.id_turma) {
      const turmaId = String(classByUser.id_turma);
      // Só atualiza se o valor for diferente do atual
      if (form.getValues('id_turma') !== turmaId) {
        form.setValue('id_turma', turmaId);
      }
    }
  }, [classByUser, selectedRole, form]);

  // Hook de Mutação
  const updateUserMutation = useUpdateUser(userId);

  // 4. Submit Handler
  const onSubmit = (data: FormData) => {
    console.log('Dados do formulário no submit:', data);
    console.log('id_escola no submit:', data.id_escola);

    // Garantir que o id_escola está presente
    if (!data.id_escola) {
      toast.error('Erro de validação', {
        description: 'A escola é obrigatória',
      });
      return;
    }

    const payload = {
      role: data.role,
      nome: data.fullName,
      email: data.email,
      data_nascimento: data.data_nascimento.toISOString(),
      escola_id: parseInt(String(data.id_escola), 10),
      turma_id: data.id_turma ? parseInt(String(data.id_turma), 10) : null,
      turmas_ids: data.id_turmas?.map((id) => parseInt(id, 10)) || [],
    };

    console.log('Payload sendo enviado:', payload);
    updateUserMutation.mutate(payload);
  };

  if (isLoadingUser) return <PageLoader />;
  if (isError)
    return (
      <div className="p-8 text-center text-red-500">
        Erro ao carregar usuário.
      </div>
    );

  const isSaving = updateUserMutation.isPending;

  return (
    <Card className="mx-auto mt-8 w-full max-w-2xl">
      <CardHeader className="flex flex-row items-center gap-4 space-y-0">
        <Button
          variant="ghost"
          size="icon"
          onClick={() => navigate({ to: '/admin' })}
        >
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <div>
          <CardTitle>Editar Usuário</CardTitle>
          <CardDescription>
            Atualize as informações de {userData?.nome}
          </CardDescription>
        </div>
      </CardHeader>

      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            {/* Role (Geralmente desabilitado na edição, mas mantido ativo aqui conforme pedido) */}
            <FormField
              control={form.control}
              name="role"
              render={({ field }) => (
                <FormItem className="space-y-3">
                  <FormLabel>Perfil do Usuário</FormLabel>
                  <FormControl>
                    <RadioGroup
                      onValueChange={field.onChange}
                      value={field.value}
                      className="grid grid-cols-2 gap-4"
                      // Se quiser impedir a troca de role na edição: disabled
                    >
                      <FormItem className="flex items-center space-y-0 space-x-3">
                        <FormControl>
                          <RadioGroupItem value="PROFESSOR" />
                        </FormControl>
                        <FormLabel className="font-normal">Professor</FormLabel>
                      </FormItem>
                      <FormItem className="flex items-center space-y-0 space-x-3">
                        <FormControl>
                          <RadioGroupItem value="ALUNO" />
                        </FormControl>
                        <FormLabel className="font-normal">Aluno</FormLabel>
                      </FormItem>
                      {!isGestorEscola && (
                          <>
                              <FormItem className="flex items-center space-y-0 space-x-3">
                                  <FormControl>
                                      <RadioGroupItem value="ADMINISTRADOR" />
                                  </FormControl>
                                  <FormLabel className="font-normal">
                                      Administrador
                                  </FormLabel>
                              </FormItem>
                              <FormItem className="flex items-center space-y-0 space-x-3">
                                  <FormControl>
                                      <RadioGroupItem value="GESTOR_ESCOLA" />
                                  </FormControl>
                                  <FormLabel className="font-normal">
                                      Gestor Escola
                                  </FormLabel>
                              </FormItem>
                          </>
                      )}
                    </RadioGroup>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Escola - SEMPRE DESABILITADA NA EDIÇÃO */}
            <FormField
              control={form.control}
              name="id_escola"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Escola</FormLabel>
                  <Select
                      key={field.value} // Força re-render quando o valor muda
                      onValueChange={field.onChange}
                      value={field.value}
                      defaultValue={field.value} // Adiciona defaultValue
                      disabled={true} // Volta para disabled já que funciona agora
                  >
                    <FormControl>
                      <div className="relative">
                        <Building2 className="text-muted-foreground absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2" />
                        <SelectTrigger className="pl-10">
                          <SelectValue
                            placeholder={
                              isLoadingSchools
                                ? 'Carregando...'
                                : 'Escola pré-selecionada'
                            }
                          />
                        </SelectTrigger>
                      </div>
                    </FormControl>
                    <SelectContent>
                      {schools?.map((school) => (
                        <SelectItem key={school.id} value={school.id}>
                          {school.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {/* Mostrar o valor atual para debug */}
                  {field.value && (
                    <p className="text-muted-foreground text-xs mt-1">
                      ID da escola: {field.value}
                    </p>
                  )}
                  <p className="text-muted-foreground text-sm mt-1">
                    A escola não pode ser alterada na edição
                  </p>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Turma (Aluno) - PRÉ-SELECIONADA MAS EDITÁVEL */}
            {selectedRole === 'ALUNO' && (
              <FormField
                control={form.control}
                name="id_turma"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Turma</FormLabel>
                    <Select
                      onValueChange={field.onChange}
                      value={field.value}
                      disabled={!classes || classes.length === 0}
                    >
                      <FormControl>
                        <div className="relative">
                          <Users className="text-muted-foreground absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2" />
                          <SelectTrigger className="pl-10">
                            <SelectValue
                              placeholder={
                                isLoadingClasses
                                  ? 'Carregando turmas...'
                                  : !classes || classes.length === 0
                                  ? 'Nenhuma turma disponível'
                                  : 'Selecione uma turma'
                              }
                            />
                          </SelectTrigger>
                        </div>
                      </FormControl>
                      <SelectContent>
                        {classes?.map((turma) => (
                          <SelectItem key={turma.id} value={String(turma.id)}>
                            {turma.name}
                            {turma.year &&
                              turma.shift &&
                              ` (${turma.year} - ${turma.shift})`}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    {isLoadingClasses && (
                      <p className="text-muted-foreground text-sm mt-1">
                        Carregando turmas disponíveis...
                      </p>
                    )}
                    {!isLoadingClasses && classes && classes.length > 0 && (
                      <p className="text-muted-foreground text-sm mt-1">
                        Você pode alterar a turma do aluno
                      </p>
                    )}
                    <FormMessage />
                  </FormItem>
                )}
              />
            )}

            {/* Turmas (Professor - Multipla Escolha) */}
            {selectedRole === 'PROFESSOR' && (
              <FormField
                control={form.control}
                name="id_turmas"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Turmas</FormLabel>
                    <FormControl>
                      <div>
                        {!selectedSchoolId ? (
                          <div className="text-muted-foreground rounded-md border p-4 text-sm">
                            Selecione uma escola primeiro
                          </div>
                        ) : (
                          <MultipleClassSelector
                            classes={classes || []}
                            selectedIds={field.value || []}
                            onChange={field.onChange}
                            disabled={isLoadingClasses}
                          />
                        )}
                      </div>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            )}

            {/* Nome */}
            <FormField
              control={form.control}
              name="fullName"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Nome Completo</FormLabel>
                  <FormControl>
                    <div className="relative">
                      <User className="text-muted-foreground absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2" />
                      <Input
                        placeholder="Nome Sobrenome"
                        {...field}
                        className="pl-10"
                      />
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {/* Email */}
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Email</FormLabel>
                    <FormControl>
                      <div className="relative">
                        <AtSign className="text-muted-foreground absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2" />
                        <Input type="email" {...field} className="pl-10" />
                      </div>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Data Nascimento */}
              <FormField
                control={form.control}
                name="data_nascimento"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Data de Nascimento</FormLabel>
                    <FormControl>
                      <div className="relative">
                        <Calendar className="text-muted-foreground absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2" />
                        <Input
                          type="date"
                          {...field}
                          className="pl-10"
                          // Converte Date para string YYYY-MM-DD para o input
                          value={
                            field.value
                              ? new Date(field.value)
                                  .toISOString()
                                  .split('T')[0]
                              : ''
                          }
                          onChange={(e) => field.onChange(e.target.valueAsDate)}
                        />
                      </div>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <Button type="submit" className="w-full" disabled={isSaving}>
              <Save className="mr-2 h-4 w-4" />
              {isSaving ? 'Salvando...' : 'Salvar Alterações'}
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
