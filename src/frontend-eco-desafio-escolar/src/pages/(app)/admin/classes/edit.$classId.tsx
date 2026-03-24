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
import { PageLoader } from '@/components/ui/PageLoader'; // Para o estado de carregamento

// Importe sua API e o formulário reutilizável
import { api } from '@/services/api';
import { ClassForm, type ClassFormData } from './-components/ClassForm'; // Caminho para o ClassForm

// --- Definição da Rota ---
export const Route = createFileRoute('/(app)/admin/classes/edit/$classId')({
  component: EditClassPage,
});

// --- Lógica de API para Edição ---

// 1. API para BUSCAR uma turma pelo ID
// (Retorna o TurmaDTO completo)
const fetchClassById = async (id: string) => {
  console.log(`Buscando (GET) /turmas/${id}`);
  const response = await api.get(`/turmas/${id}`);
  return response.data;
};

// 2. API para ATUALIZAR uma turma
const updateClassApi = async ({
  id,
  data,
}: {
  id: string;
  data: ClassFormData; // Dados do formulário
}) => {
  // Mapeia os dados do formulário (frontend) para o TurmaDTO (backend)
  const payload = {
    nome: data.name,
    serie: data.series,
    ano_letivo: data.year,
    codigo_turma: data.classCode,
    // Converte o ID da escola (string do form) para número (Long do DTO)
    id_Escola: parseInt(data.schoolId, 10),
  };
  console.log(`Enviando (PUT) para /turmas/${id}:`, payload);
  // Seu controller de 'update' é @PutMapping
  const response = await api.put(`/turmas/${id}`, payload);
  return response.data;
};
// --- Fim da Lógica de API ---

function EditClassPage() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  // Pega o 'classId' da URL (ex: /admin/classes/edit/123)
  const { classId } = useParams({ from: Route.id }); // 1. Busca os dados da turma para preencher o formulário

  const { data: classData, isLoading } = useQuery({
    queryKey: ['classes', classId], // Chave de query única para esta turma
    queryFn: () => fetchClassById(classId),
  }); // 2. Mutation para ATUALIZAR a turma

  const mutation = useMutation({
    mutationFn: updateClassApi,
    onSuccess: () => {
      toast.success('Turma atualizada com sucesso!');
      // Invalida a lista (para atualizar a /admin/users?tab=turmas)
      queryClient.invalidateQueries({ queryKey: ['classes'] });
      // Invalida o item específico (para garantir que os dados sejam recarregados se o usuário voltar)
      queryClient.invalidateQueries({ queryKey: ['classes', classId] });
      navigate({ to: '/admin', search: { tab: 'turmas' } }); // Volta para a lista
    },
    onError: (error) => {
      toast.error('Erro ao atualizar turma', {
        description: (error as Error).message,
      });
    },
  });

  // 3. Função 'onSubmit' que será passada para o ClassForm
  const onFormSubmit = (formData: ClassFormData) => {
    // Chama a mutação com o ID da URL e os dados do formulário
    mutation.mutate({ id: classId, data: formData });
  }; // Exibe um loader enquanto o 'useQuery' busca os dados da turma

  if (isLoading) {
    return <PageLoader />;
  }

  return (
    <div className="container mx-auto max-w-2xl py-8">
           {' '}
      <Card>
               {' '}
        <CardHeader>
                    <CardTitle>Editar Turma</CardTitle>         {' '}
          <CardDescription>
                        Altere as informações da turma.          {' '}
          </CardDescription>
                 {' '}
        </CardHeader>
               {' '}
        <CardContent>
          {/* Renderiza o ClassForm (que você já tem) e passa:
            1. initialData: Os dados do 'useQuery' (para preencher o form)
            2. onSubmit: A função 'onFormSubmit' (que chama a mutação de 'update')
            3. isSubmitting: O estado 'pending' da mutação
          */}
                   {' '}
          <ClassForm
            initialData={classData}
            onSubmit={onFormSubmit}
            isSubmitting={mutation.isPending}
            submitText="Salvar Alterações"
          />
                 {' '}
        </CardContent>
             {' '}
      </Card>
         {' '}
    </div>
  );
}
