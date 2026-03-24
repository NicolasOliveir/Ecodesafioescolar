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
// (Ajuste o caminho se o seu ClassForm não estiver em '-components')
import { ClassForm, type ClassFormData } from './-components/ClassForm';

// --- Definição da Rota (TanStack Router) ---
export const Route = createFileRoute('/(app)/admin/classes/create')({
  component: CreateClassPage,
});

// --- API Real (POST) ---
// Esta função faz a chamada 'POST /turmas'
const createClassApi = async (data: ClassFormData): Promise<any> => {
  // Mapeia os nomes do Formulário (frontend) para os nomes do DTO (backend)
  const payload = {
    nome: data.name,
    serie: data.series,
    ano_letivo: data.year,
    codigo_turma: data.classCode,
    id_Escola: Number(data.schoolId), // Converte a string 'id' do <Select> para 'number'
  };

  console.log('Enviando para a API /turmas:', payload);
  // O controller @PostMapping do seu backend retorna 'void' (nada)
  await api.post('/turmas', payload);
  // Retornamos o payload apenas para que o 'onSuccess' possa exibir o nome
  return payload;
};

// --- Componente Principal ---
function CreateClassPage() {
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  const mutation = useMutation({
    mutationFn: createClassApi,
    onSuccess: (newClass) => {
      // 'newClass' é o payload que retornamos
      toast.success('Turma criada com sucesso!', {
        description: `A turma ${newClass.nome} foi cadastrada.`,
      });
      queryClient.invalidateQueries({ queryKey: ['classes'] }); // Atualiza a lista de turmas
      // Redireciona de volta para a página de admin, na aba 'turmas'
      navigate({ to: '/admin', search: { tab: 'turmas' } });
    },
    onError: (error) => {
      toast.error('Erro ao criar turma', {
        description: (error as Error).message,
      });
    },
  });

  // Função que o formulário chamará ao ser enviado
  function onSubmit(data: ClassFormData) {
    mutation.mutate(data);
  }

  return (
    // Renderiza o Card e o Formulário
    <Card className="mx-auto mt-8 w-full max-w-2xl">
      <CardHeader>
        <CardTitle>Nova Turma</CardTitle>
        <CardDescription>
          Cadastre uma nova turma e associe-a a uma escola.
        </CardDescription>
      </CardHeader>
      <CardContent>
        {/* Renderiza o formulário reutilizável, passando:
          - A função de 'submit' (que chama a mutação de 'create')
          - O estado de 'loading' da mutação
          - O texto do botão
        */}
        <ClassForm
          onSubmit={onSubmit}
          isSubmitting={mutation.isPending}
          submitText="Cadastrar Turma"
        />
      </CardContent>
    </Card>
  );
}
