import { useEffect, useMemo } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { object, string, number, type InferType } from 'yup';
import { useQuery } from '@tanstack/react-query'; // Para buscar escolas
import { api } from '@/services/api'; // Para buscar escolas

// shadcn/ui components
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Check, Users, MapPin, Calendar, Hash, Building2 } from 'lucide-react'; 

// --- Validação (Yup) ---
// Schema que corresponde aos campos do formulário (e do DTO)
const schema = object({
  name: string().required('O nome da turma é obrigatório'),
  series: string().required('A série é obrigatória'),
  year: number().typeError('O ano deve ser um número').required('O ano é obrigatório').min(2000),
  classCode: string().required('O código da turma é obrigatório'),
  schoolId: string().required('A escola é obrigatória'), // 'id_Escola'
});
export type ClassFormData = InferType<typeof schema>;

// --- Props do Formulário Reutilizável ---
interface ClassFormProps {
  onSubmit: (data: ClassFormData) => void;
  isSubmitting: boolean;
  submitText?: string;
  initialData?: any; // DTO da Turma vindo da API (para edição)
}

// --- API para buscar escolas (para o Select) ---
type EscolaDTO = {
  codigo_escola: number;
  nome: string;
}
// Esta função busca todas as escolas para preencher o <Select>
const fetchSchoolsForSelect = async (): Promise<EscolaDTO[]> => {
  const response = await api.get('/escolas');
  return response.data;
}

// --- Componente do Formulário ---
export function ClassForm({
  onSubmit,
  isSubmitting,
  submitText = 'Salvar',
  initialData,
}: ClassFormProps) {

  // Query para buscar as escolas
  const { data: schools, isLoading: isLoadingSchools } = useQuery({
    queryKey: ['allSchools'], // Cache para o seletor
    queryFn: fetchSchoolsForSelect,
  });

  // Mapeia dados da API (TurmaDTO) para o formulário
  const defaultValues = useMemo(() => {
    return {
      name: initialData?.nome || '',
      series: initialData?.serie || '',
      year: initialData?.ano_letivo || new Date().getFullYear(),
      classCode: initialData?.codigo_turma || '',
      // O 'id_Escola' vem como número, o <Select> usa string
      schoolId: initialData ? String(initialData.id_Escola) : '', 
    };
  }, [initialData]);

  const form = useForm<ClassFormData>({
    resolver: yupResolver(schema),
    defaultValues: defaultValues,
  });

  // Preenche o formulário quando os dados de edição chegam (do useQuery)
  useEffect(() => {
    if (initialData) {
      // 'form.reset()' atualiza o estado interno do react-hook-form
      form.reset(defaultValues); 
    }
  }, [initialData, defaultValues, form.reset]);

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        
        {/* Campo Escola (Obrigatório pelo DTO) */}
        <FormField
          control={form.control}
          name="schoolId"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Escola</FormLabel>
              <Select onValueChange={field.onChange} value={field.value} disabled={isLoadingSchools}>
                <FormControl>
                  <div className="relative">
                    <Building2 className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                    <SelectTrigger className="pl-10">
                      <SelectValue placeholder={isLoadingSchools ? "Carregando escolas..." : "Selecione uma escola"} />
                    </SelectTrigger>
                  </div>
                </FormControl>
                <SelectContent>
                  {/* Itera sobre as escolas buscadas da API */}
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

        {/* Campo Nome da Turma */}
        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Nome da Turma</FormLabel>
              <FormControl>
                <div className="relative">
                  <Users className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input placeholder="Ex: Turma 5A" {...field} className="pl-10" />
                </div>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {/* Campo Série */}
          <FormField
            control={form.control}
            name="series"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Série</FormLabel>
                <FormControl>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                    <Input placeholder="Ex: 5º Ano" {...field} className="pl-10" />
                  </div>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Campo Ano Letivo */}
          <FormField
            control={form.control}
            name="year"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Ano Letivo</FormLabel>
                <FormControl>
                  <div className="relative">
                    <Calendar className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                    <Input 
                      type="number" 
                      placeholder="Ex: 2025" 
                      {...field} 
                      className="pl-10" 
                      // Garante que o RHF receba um número
                      onChange={e => field.onChange(parseInt(e.target.value) || '')} 
                    />
                  </div>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        {/* Campo Código da Turma */}
        <FormField
          control={form.control}
          name="classCode"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Código da Turma</FormLabel>
              <FormControl>
                <div className="relative">
                  <Hash className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input placeholder="Código único (ex: T5A-2025)" {...field} className="pl-10" />
                </div>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        
        <Alert variant="default">
          <MapPin className="h-4 w-4" />
          <AlertDescription>
            A escola selecionada será associada a esta turma.
          </AlertDescription>
        </Alert>

        <Button type="submit" className="w-full" disabled={isSubmitting || isLoadingSchools}>
          <Check className="mr-2 h-4 w-4" />
          {isSubmitting ? 'Salvando...' : submitText}
        </Button>
      </form>
    </Form>
  );
}