import { useEffect, useMemo } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
// 1. Importar 'date' para o schema
import { object, string, date, type InferType } from 'yup';
// 2. Importar 'useQuery' para buscar escolas/turmas
import { useQuery } from '@tanstack/react-query';
import { api } from '@/services/api';

// shadcn/ui components
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

// 3. Importar ícones
import { AtSign, User, Check, Calendar, Building2, Users } from 'lucide-react';

// --- Tipos de API (para os Selects) ---
type ApiEscola = { codigo_escola: number; nome: string };
type ApiTurma = { id_turma: number; nome: string };

// --- API Reais ---
const fetchSchools = async (): Promise<ApiEscola[]> => {
  const res = await api.get('/escolas');
  return res.data;
}
const fetchClasses = async (): Promise<ApiTurma[]> => {
  const res = await api.get('/turmas');
  return res.data;
}

// --- Validação (Yup) ---
// 4. Schema atualizado com todos os campos do DTO
const schema = object({
  // Mapeia para o Enum TipoUsuario
  role: string().oneOf(['PROFESSOR', 'ADMINISTRADOR', 'ALUNO', 'GESTOR_ESCOLA']).required('O perfil é obrigatório'),
  fullName: string().required('O nome completo é obrigatório'),
  email: string().email('Email inválido').required('O email é obrigatório'),
  data_nascimento: date().required('A data de nascimento é obrigatória').max(new Date()),
  id_escola: string().required('A escola é obrigatória'),
  id_turma: string().required('A turma é obrigatória'),
});
export type UserFormData = InferType<typeof schema>;

// --- Props do Formulário ---
interface UserFormProps {
  onSubmit: (data: UserFormData) => void;
  isSubmitting: boolean;
  submitText?: string;
  initialData?: any; // DTO do Usuário (para edição)
}

// --- Componente Principal do Formulário ---
export function UserForm({
  onSubmit,
  isSubmitting,
  submitText = 'Salvar',
  initialData,
}: UserFormProps) {

  // 5. Buscar dados para os Selects
  const { data: schools, isLoading: isLoadingSchools } = useQuery({ 
    queryKey: ['allSchools'], 
    queryFn: fetchSchools 
  });
  const { data: classes, isLoading: isLoadingClasses } = useQuery({ 
    queryKey: ['allClasses'], 
    queryFn: fetchClasses 
  });

  // 6. Mapear dados da API (UsuarioDTO) para o formulário
  const defaultValues = useMemo(() => {
    return {
      role: initialData?.perfil || 'PROFESSOR',
      fullName: initialData?.nome || '',
      email: initialData?.email || '',
      // O formulário usa 'Date', o DTO vem como 'Instant' (string)
      data_nascimento: initialData?.data_nascimento ? new Date(initialData.data_nascimento) : undefined,
      // O formulário usa 'string' para Select, o DTO vem como 'number'
      id_escola: initialData ? String(initialData.id_escola) : '',
      id_turma: initialData ? String(initialData.id_turma) : '',
    };
  }, [initialData]);

  const form = useForm<UserFormData>({
    resolver: yupResolver(schema),
    defaultValues: defaultValues,
  });

  // 7. Preenche o formulário quando 'initialData' (do useQuery) chega
  useEffect(() => {
    if (initialData) {
      form.reset(defaultValues);
    }
  }, [initialData, defaultValues, form.reset]);

  const isLoading = isSubmitting || isLoadingSchools || isLoadingClasses;

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        
        {/* Campo de Role (Perfil) - Atualizado com 4 opções */}
        <FormField
          control={form.control}
          name="role"
          render={({ field }) => (
            <FormItem className="space-y-3">
              <FormLabel>Perfil do Usuário</FormLabel>
              <FormControl>
                <RadioGroup
                  onValueChange={field.onChange}
                  value={field.value} // Controlado pelo RHF
                  className="grid grid-cols-2 gap-4"
                >
                  <FormItem className="flex items-center space-x-3 space-y-0">
                    <FormControl>
                      <RadioGroupItem value="PROFESSOR" />
                    </FormControl>
                    <FormLabel className="font-normal">Professor</FormLabel>
                  </FormItem>
                  <FormItem className="flex items-center space-x-3 space-y-0">
                    <FormControl>
                      <RadioGroupItem value="ALUNO" />
                    </FormControl>
                    <FormLabel className="font-normal">Aluno</FormLabel>
                  </FormItem>
                  <FormItem className="flex items-center space-x-3 space-y-0">
                    <FormControl>
                      {/* O valor é 'ADMINISTRADOR' (Enum) */}
                      <RadioGroupItem value="ADMINISTRADOR" /> 
                    </FormControl>
                      {/* O rótulo explica quem é */}
                    <FormLabel className="font-normal">Administrador (Secretaria)</FormLabel>
                  </FormItem>
                  <FormItem className="flex items-center space-x-3 space-y-0">
                    <FormControl>
                      <RadioGroupItem value="GESTOR_ESCOLA" />
                    </FormControl>
                    <FormLabel className="font-normal">Gestor Escola</FormLabel>
                  </FormItem>
                </RadioGroup>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* 8. Campos Select para Escola e Turma */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <FormField
            control={form.control}
            name="id_escola"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Escola</FormLabel>
                <Select onValueChange={field.onChange} value={field.value} disabled={isLoadingSchools}>
                  <FormControl>
                    <div className="relative">
                      <Building2 className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                      <SelectTrigger className="pl-10">
                        <SelectValue placeholder={isLoadingSchools ? "Carregando..." : "Selecione uma escola"} />
                      </SelectTrigger>
                    </div>
                  </FormControl>
                  <SelectContent>
                    {schools?.map(school => (
                      <SelectItem key={school.codigo_escola} value={String(school.codigo_escola)}>
                        {school.nome}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
           )}
          />

          <FormField
            control={form.control}
            name="id_turma"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Turma</FormLabel>
                <Select onValueChange={field.onChange} value={field.value} disabled={isLoadingClasses}>
                  <FormControl>
                    <div className="relative">
                      <Users className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                   <SelectTrigger className="pl-10">
                        <SelectValue placeholder={isLoadingClasses ? "Carregando..." : "Selecione uma turma"} />
                      </SelectTrigger>
                    </div>
                  </FormControl>
                 <SelectContent>
                    {classes?.map(turma => (
                      <SelectItem key={turma.id_turma} value={String(turma.id_turma)}>
                        {turma.nome}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
           )}
          />
        </div>

        {/* Campo de Nome Completo */}
        <FormField
          control={form.control}
          name="fullName"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Nome Completo</FormLabel>
              <FormControl>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input placeholder="Nome Sobrenome" {...field} className="pl-10" />
                </div>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {/* Campo de Email */}
          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem>
               <FormLabel>Email de Acesso</FormLabel>
                <FormControl>
                  <div className="relative">
                    <AtSign className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                   <Input type="email" placeholder="usuario@escola.com" {...field} className="pl-10" />
                  </div>
                </FormControl>
                <FormMessage />
              </FormItem>
           )}
          />

          {/* Campo Data de Nascimento */}
          <FormField
            control={form.control}
            name="data_nascimento"
           render={({ field }) => (
              <FormItem>
                <FormLabel>Data de Nascimento</FormLabel>
                <FormControl>
                  <div className="relative">
                    <Calendar className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                    <Input 
                      type="date" 
                      {...field} 
                      className="pl-10"
                     // Converte o valor 'Date' do RHF para o formato 'YYYY-MM-DD' do input
                      value={field.value ? new Date(field.value).toISOString().split('T')[0] : ''}
                      // Converte o 'value' do input de volta para um objeto 'Date'
                      onChange={(e) => field.onChange(e.target.valueAsDate)}
                    />
                  </div>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <Button type="submit" className="w-full" disabled={isLoading}>
        <Check className="mr-2 h-4 w-4" />
         {isSubmitting ? 'Salvando...' : submitText}
        </Button>
      </form>
    </Form>
  );
}