import { useMutation, useQueryClient } from '@tanstack/react-query';
import { createFileRoute, useNavigate } from '@tanstack/react-router';
import { toast } from 'sonner';
import { api } from '@/services/api';

// shadcn/ui components
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

// 1. Importar o formulário reutilizável e seu tipo
import { SchoolForm, type SchoolFormData } from './-components/SchoolForm';

// --- Definição da Rota (TanStack Router) ---
export const Route = createFileRoute('/(app)/admin/schools/create')({
  component: CreateSchoolPage,
});

// 2. Definir o tipo de retorno da API
type CreatedSchool = {
  codigo_escola: number;
  nome: string;
};

// --- API Real (POST) ---
const createSchoolApi = async (
  data: SchoolFormData,
): Promise<CreatedSchool> => {
  const payload = {
    nome: data.name,
    cnpj: data.cnpj,
    endereco: data.address,
    telefone: data.phone,
  };
  console.log('Enviando para a API /escolas:', payload);
  const response = await api.post('/escolas', payload);
  return response.data;
};

// --- Componente Principal ---
function CreateSchoolPage() {
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  const mutation = useMutation({
    mutationFn: createSchoolApi,
    onSuccess: (newSchool) => {
      toast.success('Escola criada com sucesso!', {
        description: `A escola ${newSchool.nome} foi cadastrada.`,
      });
      queryClient.invalidateQueries({ queryKey: ['schools'] });
      navigate({ to: '/admin', search: { tab: 'escolas' } });
    },
    onError: (error) => {
      toast.error('Erro ao criar escola', {
        description: (error as Error).message,
      });
    },
  });

  function onSubmit(data: SchoolFormData) {
    mutation.mutate(data);
  }

  return (
    <Card className="mx-auto mt-8 w-full max-w-2xl">
      <CardHeader>
        <CardTitle>Nova Escola</CardTitle>
        <CardDescription>
          Cadastre uma nova instituição de ensino na plataforma.
        </CardDescription>
      </CardHeader>

      <CardContent>
        {/* 3. Renderizar o formulário reutilizável */}

        <SchoolForm
          onSubmit={onSubmit}
          isSubmitting={mutation.isPending}
          submitText="Cadastrar Escola"
          // Não passamos 'initialData' (modo de criação)
        />
      </CardContent>
    </Card>
  );
}
