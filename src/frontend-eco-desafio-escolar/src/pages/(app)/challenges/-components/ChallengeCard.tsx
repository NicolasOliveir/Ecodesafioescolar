import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { yupResolver } from '@hookform/resolvers/yup';
import { object, mixed, type InferType } from 'yup';

// shadcn/ui components
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
 Card,
 CardContent,
 CardDescription,
 CardFooter,
 CardHeader,
 CardTitle,
} from '@/components/ui/card';
import {
 Dialog,
 DialogContent,
 DialogDescription,
 DialogFooter,
 DialogHeader,
 DialogTitle,
 DialogTrigger,
} from '@/components/ui/dialog';
import {
 Form,
 FormControl,
 FormField,
 FormItem,
 FormLabel,
 FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input'; 

// Icons
import { CheckCircle, Clock, Send, XCircle } from 'lucide-react';

// --- INÍCIO DA MODIFICAÇÃO (API Real) ---
import { api } from '@/services/api';
// 1. Importar o hook da sessão para obter o ID do usuário
import { useSession } from '@/features/auth-feature/contexts/useSession';
// --- FIM DA MODIFICAÇÃO ---


// 1. Tipo de dado para um Desafio (visto pelo Aluno)
export type StudentChallenge = {
 id: string;
 title: string;
 description: string;
 points: number;
 status: 'AVAILABLE' | 'PENDING' | 'APPROVED' | 'REJECTED';
};

// 2. Schema de validação para o envio da evidência
const submissionSchema = object({
 evidence: mixed<FileList>()
  .required('Você precisa enviar uma evidência (foto).')
  .test(
   'fileSize',
   'O arquivo é muito grande (máx 5MB)',
   (value) => !value || (value[0] && value[0].size <= 5 * 1024 * 1024)
  ),
});
type SubmissionFormData = InferType<typeof submissionSchema>;


// --- INÍCIO DA CORREÇÃO (API de Submissão) ---
// 3. API Real para enviar a submissão (AGORA COMO FORMDATA)
const submitEvidenceApi = async (
 challengeId: string,
 data: SubmissionFormData,
  userId: number, // O backend espera um Long (number)
) => {
  
  // 3.1. Criar um FormData para enviar o arquivo e os IDs
  const formData = new FormData();
  
  // 3.2. Adicionar os campos que o @RequestParam("...") espera no Controller
  formData.append('file', data.evidence[0]); // O arquivo
  formData.append('usuarioId', String(userId)); // O ID do usuário (convertido para String)
  formData.append('desafioId', challengeId); // O ID do desafio (já é string)

 console.log(`Enviando FormData (arquivo) para /submissao-desafios...`);

  // 3.3. Chamar a API real
  // (Axios definirá automaticamente o Content-Type como multipart/form-data)
  const response = await api.post('/submissao-desafios', formData);
 return response.data;
};
// --- FIM DA CORREÇÃO ---

// 4. Props do Componente
interface ChallengeCardProps {
 challenge: StudentChallenge;
}

export function ChallengeCard({ challenge }: ChallengeCardProps) {
 const queryClient = useQueryClient();
 const [isModalOpen, setIsModalOpen] = useState(false);
 
 // 5. Obter a sessão do usuário logado
 const { session } = useSession(); // session é o UsuarioDTO (ou a interface Session)

 console.log(`[ChallengeCard] Renderizando desafio ID=${challenge.id}, status=${challenge.status}`);

 const form = useForm<SubmissionFormData>({
  resolver: yupResolver(submissionSchema),
 });

 // Mutation para enviar a evidência
 const mutation = useMutation({
  // 6. 'session.id_usuario' (number) é passado para a API
  mutationFn: (data: SubmissionFormData) =>
   submitEvidenceApi(challenge.id, data, session.id),
  
  onSuccess: (data) => {
   console.log('[ChallengeCard] Submissão criada com sucesso:', data);
   toast.success('Evidência enviada com sucesso!', {
    description: 'Aguarde a validação do seu professor.',
  });
   console.log('[ChallengeCard] Invalidando queries com userId:', session.id);
   queryClient.invalidateQueries({ queryKey: ['studentChallenges', session.id] });
   setIsModalOpen(false);
   form.reset();
  },
  onError: (error) => {
   toast.error('Erro ao enviar', { description: error.message });
 },
 });

 const onSubmit = (data: SubmissionFormData) => {
  // 7. Verificação defensiva
  if (!session.id) {
   toast.error("Erro de sessão: ID do usuário não encontrado. Faça login novamente.");
   return;
  }
  mutation.mutate(data);
 };

 // 8. Renderiza o rodapé (Lógica mantida)
 const renderFooter = () => {
  switch (challenge.status) {
   case 'AVAILABLE':
    return (
     // O Dialog é o wrapper para o modal de envio
     <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
      <DialogTrigger asChild>
       <Button>
        <Send className="mr-2 h-4 w-4" />
        Enviar Evidência
       </Button>
      </DialogTrigger>
      <DialogContent>
       <DialogHeader>
        <DialogTitle>{challenge.title}</DialogTitle>
        <DialogDescription>{challenge.description}</DialogDescription>
       </DialogHeader>
       <Form {...form}>
        <form
          onSubmit={form.handleSubmit(onSubmit)}
        className="space-y-4"
        >
          <FormField
           control={form.control}
           name="evidence"
           render={({ field }) => (
            <FormItem>
           <FormLabel>Foto da Evidência</FormLabel>
            <FormControl>
              <Input
                type="file"
                accept="image/*"
                onChange={(e) => field.onChange(e.target.files)}
              />
             </FormControl>
         <FormMessage />
            </FormItem>
          )}
         />
         <DialogFooter>
          <Button
            variant="outline"
           onClick={() => setIsModalOpen(false)}
           >
            Cancelar
        </Button>
        <Button type="submit" disabled={mutation.isPending}>
           {mutation.isPending ? 'Enviando...' : 'Confirmar Envio'}
        </Button>
        </DialogFooter>
        </form>
       </Form>
      </DialogContent>
     </Dialog>
    );
   case 'PENDING':
    return (
     <Button variant="outline" disabled>
      <Clock className="mr-2 h-4 w-4" />
      Aguardando Validação
     </Button>
    );
   case 'APPROVED':
    return (
     <div className="flex items-center font-medium text-green-600">
     <CheckCircle className="mr-2 h-4 w-4" />
      Concluído (+{challenge.points} pts)
     </div>
    );
   case 'REJECTED':
    return (
     <div className="text-destructive flex items-center font-medium">
     <XCircle className="mr-2 h-4 w-4" />
     Rejeitado
     </div>
    );
  }
 };

 return (
  <Card>
   <CardHeader>
    <CardTitle>{challenge.title}</CardTitle>
   <CardDescription>{challenge.description}</CardDescription>
 </CardHeader>
 <CardContent>
    <Badge>+{challenge.points} Pontos</Badge>
   </CardContent>
   <CardFooter>{renderFooter()}</CardFooter>
  </Card>
 );
}