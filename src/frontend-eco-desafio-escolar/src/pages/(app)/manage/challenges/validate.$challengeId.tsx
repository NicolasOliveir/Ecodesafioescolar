import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { createFileRoute, Link } from '@tanstack/react-router';
import { useState } from 'react';

// Componentes
import { PageLoader } from '@/components/ui/PageLoader';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
// 1. Corrigir o caminho de importação (baseado na sua imagem)
import { SubmissionCard, type PendingSubmission } from './-components/SubmissionCard';
import { api } from '@/services/api';

// Icons
import { ArrowLeft, CheckCircle } from 'lucide-react';
import { toast } from 'sonner';

// 2. Tipo do DTO de Submissão (vem do GET /submissao-desafios)
type SubmissaoDTO = {
 id: number;
 // 'resposta' (o BLOB) não é enviado aqui
 status: boolean; // false = PENDENTE
 correta: boolean | null;
 dataSubmissao: string; // Instant
 desafioId: number;
 usuarioId: number;
 usuarioNome: string | null; // Agora é preenchido pelo backend
}

// 3. Tipo do DTO do Desafio (vem do GET /desafios/:id)
type DesafioDTO = {
 id: number;
 titulo: string;
}

// 4. Tipo combinado que a página usa
type ChallengeValidationData = {
 challengeTitle: string;
 pendingSubmissions: PendingSubmission[];
};


// --- INÍCIO DA MODIFICAÇÃO (API Reais) ---
// 5. API para BUSCAR os dados
const fetchPendingSubmissionsApi = async (challengeId: string): Promise<ChallengeValidationData> => {
 console.log('Buscando submissões pendentes para o desafio:', challengeId);
 
 const numericChallengeId = parseInt(challengeId, 10);

 const challengePromise = api.get<DesafioDTO>(`/desafios/${challengeId}`);
 const submissionsPromise = api.get<SubmissaoDTO[]>('/submissao-desafios');

 const [challengeRes, submissionsRes] = await Promise.all([challengePromise, submissionsPromise]);
 
 const challengeTitle = challengeRes.data.titulo;
 const allSubmissions = submissionsRes.data;

 // 6. Filtrar submissões pendentes
 const pending = allSubmissions.filter(sub => 
  sub.desafioId === numericChallengeId && sub.status === false
 );
 
 return {
  challengeTitle: challengeTitle,
  // 7. Mapear o DTO para o tipo 'PendingSubmission'
  pendingSubmissions: pending.map(sub => ({
   submissionId: String(sub.id),
   student: { 
    id: String(sub.usuarioId), 
    name: sub.usuarioNome || 'Aluno Anônimo' // Fallback (corrigido pelo backend)
   },
   submittedAt: new Date(sub.dataSubmissao),

      // --- A CORREÇÃO DA IMAGEM ESTÁ AQUI ---
      // 8. A URL da evidência agora aponta para o endpoint de imagem do backend
   evidenceUrl: `${api.defaults.baseURL}/submissao-desafios/${sub.id}/imagem`,
      // --- FIM DA CORREÇÃO ---
  })),
 };
};

// 9. API para APROVAR (PUT /submissao-desafios/:id)
const approveSubmissionApi = async (submissionId: string) => {
 console.log('Aprovando submissão:', submissionId);
 const payload = {
  status: true, 
  correta: true,
 };
 return api.put(`/submissao-desafios/${submissionId}`, payload);
};

// 10. API para REJEITAR (PUT /submissao-desafios/:id)
const rejectSubmissionApi = async (submissionId: string, reason: string) => {
 console.log('Rejeitando submissão:', submissionId, 'Motivo:', reason);
 const payload = {
  status: true, 
  correta: false, 
  resposta: reason, 
 };
 return api.put(`/submissao-desafios/${submissionId}`, payload);
};
// --- FIM DA MODIFICAÇÃO (API Reais) ---

// Definição da Rota (Corrigida)
export const Route = createFileRoute('/(app)/manage/challenges/validate/$challengeId')({
 loader: async ({ params, context: { queryClient } }) => {
  return queryClient.fetchQuery({
   queryKey: ['pendingSubmissions', params.challengeId],
   queryFn: () => fetchPendingSubmissionsApi(params.challengeId),
  });
 },
 component: ValidateChallengePage,
});

function ValidateChallengePage() {
 const queryClient = useQueryClient();
 const { challengeId } = Route.useParams();
 const initialData = Route.useLoaderData();

 const [processingSubmissionId, setProcessingSubmissionId] = useState<string | null>(null);

 const { data, isLoading } = useQuery({
  queryKey: ['pendingSubmissions', challengeId],
  queryFn: () => fetchPendingSubmissionsApi(challengeId),
  initialData: initialData,
  enabled: !!challengeId, 
 });

 // Mutation para Aprovar (Chama API real)
 const approveMutation = useMutation({
  mutationFn: approveSubmissionApi,
  onMutate: (submissionId) => { setProcessingSubmissionId(submissionId); },
  onSuccess: (_, __) => {
   toast.success('Submissão aprovada com sucesso!');
   queryClient.invalidateQueries({ queryKey: ['pendingSubmissions', challengeId] }); 
   queryClient.invalidateQueries({ queryKey: ['ranking'] });
  },
  onError: (error) => { toast.error('Erro ao aprovar', { description: error.message }); },
  onSettled: () => { setProcessingSubmissionId(null); },
 });

 // Mutation para Rejeitar (Chama API real)
 const rejectMutation = useMutation({
  mutationFn: ({ submissionId, reason }: { submissionId: string, reason: string; }) => rejectSubmissionApi(submissionId, reason),
  onMutate: ({ submissionId }) => { setProcessingSubmissionId(submissionId); },
  onSuccess: () => {
   toast.info('Submissão rejeitada.');
   queryClient.invalidateQueries({ queryKey: ['pendingSubmissions', challengeId] }); 
      },
  onError: (error) => { toast.error('Erro ao rejeitar', { description: error.message }); },
  onSettled: () => { setProcessingSubmissionId(null); },
 });

 const submissions = data?.pendingSubmissions || [];

 return (
  <div className="container mx-auto max-w-3xl py-8">
   {/* Cabeçalho */}
   <div className="mb-6 flex items-center gap-4">
    <Button variant="ghost" size="icon" asChild>
     <Link to="/manage/quizzes">
      <ArrowLeft className="h-5 w-5" />
  </Link>
    </Button>
    <div>
     <h1 className="text-3xl font-bold">Validar Envios</h1>
   <p className="text-xl text-muted-foreground">{data?.challengeTitle}</p>
    </div>
   </div>

   {isLoading && <PageLoader />}

   {/* Conteúdo Principal (sem alteração) */}
   {!isLoading && (
    <div className="space-y-6">
    {submissions.length > 0 ? (
      submissions.map((sub) => (
       <SubmissionCard
        key={sub.submissionId}
        submission={sub}
        onApprove={() => approveMutation.mutate(sub.submissionId)}
        onReject={(submissionId, reason) => rejectMutation.mutate({ submissionId, reason })}
        isProcessing={processingSubmissionId === sub.submissionId}
      	 />
      ))
   	  ) : (
   	   <Alert variant="default" className="border-green-500 bg-green-50 text-green-700">
   	   	 <CheckCircle className="h-4 w-4 text-green-500" />
   	   	 <AlertTitle>Tudo Certo!</AlertTitle>
   	   	 <AlertDescription>
   	   	  Não há nenhuma submissão pendente de validação para este desafio no momento.
   	  	  </AlertDescription>
  	  	 	 </Alert>
   	 	 )}
  	 </div>
  	 )}
 	 </div>
 );
}
