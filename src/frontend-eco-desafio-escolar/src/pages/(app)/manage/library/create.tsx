// (app)/manage/library/create.tsx
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { createFileRoute, useNavigate } from '@tanstack/react-router';
import { toast } from 'sonner';

// Importe os componentes de UI
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

// Importe sua API e o novo formulário
import { api } from '@/services/api';
// Ajuste o caminho para o seu LibraryForm (como você mencionou)
import { LibraryForm, type LibraryFormData } from '../../library/-components/LibraryForm';

// Definição da Rota (permanece a mesma)
export const Route = createFileRoute('/(app)/manage/library/create')({
  component: CreateLibraryContentPage,
});

// Lógica da API de 'create' (permanece a mesma)
const createLibraryContentApi = async (data: LibraryFormData) => {
  const payload = {
    titulo: data.title,
    descricao: data.description,
    tipo_conteudo: data.type,
    url_conteudo: data.url,
    tags: data.tagsString,
  };
  console.log('Enviando (POST) para /Biblioteca_Verde:', payload);
  const response = await api.post('/biblioteca_Verde', payload);
  return response.data;
};

function CreateLibraryContentPage() {
  // 1. Hook de navegação
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  // Mutation para CRIAR o conteúdo
  const mutation = useMutation({
    mutationFn: createLibraryContentApi,
    onSuccess: () => {
      toast.success('Conteúdo adicionado com sucesso!');
      queryClient.invalidateQueries({ queryKey: ['library'] });
      
      // --- CORREÇÃO AQUI ---
      // 2. Esta linha faz o redirecionamento após o sucesso
      navigate({ to: '/library' }); 
      // --- FIM DA CORREÇÃO ---
    },
    onError: (error) => {
      toast.error('Erro ao adicionar conteúdo', { description: (error as Error).message });
    },
  });

  return (
    <div className="container mx-auto max-w-2xl py-8">
      <Card>
        <CardHeader>
          <CardTitle>Adicionar Novo Conteúdo à Biblioteca Verde</CardTitle>
          <CardDescription>
            Compartilhe materiais educativos com seus alunos.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <LibraryForm
            onSubmit={mutation.mutate}
            isSubmitting={mutation.isPending}
            submitText="Adicionar à Biblioteca"
          />
        </CardContent>
      </Card>
    </div>
  );
}