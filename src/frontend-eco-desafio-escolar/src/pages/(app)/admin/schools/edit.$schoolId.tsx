import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import {
  createFileRoute,
  useNavigate,
  useParams,
} from '@tanstack/react-router';
import { toast } from 'sonner';

// Importe os componentes de UI
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { PageLoader } from '@/components/ui/PageLoader';

// Importe sua API e o formulário reutilizável
import { api } from '@/services/api';
import { SchoolForm, type SchoolFormData } from './-components/SchoolForm';

// --- Definição da Rota ---
export const Route = createFileRoute('/(app)/admin/schools/edit/$schoolId')({
  component: EditSchoolPage,
});

// --- Lógica de API para Edição ---

// 1. API para BUSCAR uma escola pelo ID
const fetchSchoolById = async (id: string) => {
  console.log(`Buscando (GET) /escolas/${id}`);
  const response = await api.get(`/escolas/${id}`);
  return response.data; // Retorna o EscolaDTO
};

// 2. API para ATUALIZAR (PUT) uma escola
// O seu backend usa PUT e um DTO 'EscolaUpdateDTO'
const updateSchoolApi = async ({
  id,
  data,
}: {
  id: string;
  data: SchoolFormData;
}) => {
  // Mapeia do formulário para o DTO de update
  const payload = {
    nome: data.name,
    cnpj: data.cnpj,
    endereco: data.address,
    telefone: data.phone,
  };
  console.log(`Enviando (PUT) para /escolas/${id}:`, payload);
  const response = await api.put(`/escolas/${id}`, payload);
  return response.data;
};
// --- Fim da Lógica de API ---

function EditSchoolPage() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { schoolId } = useParams({ from: Route.id }); // Pega o ID da URL
  // 1. Busca os dados da escola para preencher o formulário

  const { data, isLoading } = useQuery({
    queryKey: ['schools', schoolId], // Chave de query única para esta escola
    queryFn: () => fetchSchoolById(schoolId),
  }); // 2. Mutation para ATUALIZAR a escola

  const mutation = useMutation({
    mutationFn: updateSchoolApi,
    onSuccess: () => {
      toast.success('Escola atualizada com sucesso!');
      queryClient.invalidateQueries({ queryKey: ['schools'] }); // Invalida a lista
      queryClient.invalidateQueries({ queryKey: ['schools', schoolId] }); // Invalida o item
      navigate({ to: '/admin', search: { tab: 'escolas' } });
    },
    onError: (error) => {
      toast.error('Erro ao atualizar escola', {
        description: (error as Error).message,
      });
    },
  });

  // Função 'onSubmit' que será passada para o formulário
  const onFormSubmit = (formData: SchoolFormData) => {
    mutation.mutate({ id: schoolId, data: formData });
  };

  if (isLoading) {
    return <PageLoader />;
  }

  return (
    <div className="container mx-auto max-w-2xl py-8">
      <Card>
        <CardHeader>
          <CardTitle>Editar Escola</CardTitle>
          <CardDescription>
            Ajuste as informações da instituição de ensino.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <SchoolForm
            initialData={data} // Passa os dados carregados
            onSubmit={onFormSubmit}
            isSubmitting={mutation.isPending}
            submitText="Salvar Alterações"
          />
        </CardContent>
      </Card>
    </div>
  );
}
