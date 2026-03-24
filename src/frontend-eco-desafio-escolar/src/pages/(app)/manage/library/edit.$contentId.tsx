// (app)/manage/library/edit.$contentId.tsx
import {
  useMutation,
  useQuery,
  useQueryClient,
} from '@tanstack/react-query';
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
// Ajuste o caminho para o seu LibraryForm (como você mencionou)
import { LibraryForm, type LibraryFormData } from '../../library/-components/LibraryForm'; 

// Definição da nova Rota de Edição
export const Route = createFileRoute('/(app)/manage/library/edit/$contentId')({
  component: EditLibraryContentPage,
});

// --- Lógica de API para Edição ---

// 1. API para BUSCAR um conteúdo pelo ID
const fetchLibraryContentById = async (id: string) => {
  console.log(`Buscando (GET) /Biblioteca_Verde/${id}`);
  const response = await api.get(`/biblioteca_Verde/${id}`);
  return response.data; // Retorna o DTO/Entidade
};

// 2. API para ATUALIZAR um conteúdo
const updateLibraryContentApi = async ({
  id,
  data,
}: {
  id: string;
  data: LibraryFormData;
}) => {
  const payload = {
    titulo: data.title,
    descricao: data.description,
    tipo_conteudo: data.type,
    url_conteudo: data.url,
    tags: data.tagsString,
  };
  console.log(`Enviando (PATCH) para /Biblioteca_Verde/${id}:`, payload);
  const response = await api.patch(`/biblioteca_Verde/${id}`, payload);
  return response.data;
};
// --- Fim da Lógica de API ---


function EditLibraryContentPage() {
  // 1. Hook de navegação
  const navigate = useNavigate(); 
  const queryClient = useQueryClient();
  const { contentId } = useParams({ from: Route.id }); 

  // 1. Busca os dados do conteúdo para preencher o formulário
  const { data, isLoading } = useQuery({
    queryKey: ['library', contentId], 
    queryFn: () => fetchLibraryContentById(contentId),
  });

  // 2. Mutation para ATUALIZAR o conteúdo
  const mutation = useMutation({
    mutationFn: updateLibraryContentApi,
    onSuccess: () => {
      toast.success('Conteúdo atualizado com sucesso!');
      queryClient.invalidateQueries({ queryKey: ['library'] }); 
      queryClient.invalidateQueries({ queryKey: ['library', contentId] });
      
      // --- CORREÇÃO AQUI ---
      // 2. Esta linha faz o redirecionamento após o sucesso
      navigate({ to: '/library' });
      // --- FIM DA CORREÇÃO ---
    },
    onError: (error) => {
      toast.error('Erro ao atualizar conteúdo', { description: (error as Error).message });
    },
  });

  // Função 'onSubmit' que será passada para o formulário
  const onFormSubmit = (formData: LibraryFormData) => {
    mutation.mutate({ id: contentId, data: formData });
  };

  if (isLoading) {
    return <PageLoader />;
  }

  return (
    <div className="container mx-auto max-w-2xl py-8">
      <Card>
        <CardHeader>
          <CardTitle>Editar Conteúdo da Biblioteca Verde</CardTitle>
          <CardDescription>
            Ajuste as informações do material educativo.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <LibraryForm
            initialData={data}
            onSubmit={onFormSubmit}
            isSubmitting={mutation.isPending}
            submitText="Salvar Alterações"
          />
        </CardContent>
      </Card>
    </div>
  );
}