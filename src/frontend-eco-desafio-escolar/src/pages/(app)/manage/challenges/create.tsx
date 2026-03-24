import { yupResolver } from '@hookform/resolvers/yup';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { createFileRoute, useNavigate } from '@tanstack/react-router';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';
import { type InferType } from 'yup';

// Schema
import { challengeSchema } from '@/schemas/challenge-schema';

// shadcn/ui components
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { TurmaMultipleSelector } from '@/components/TurmaMultipleSelector';

// Icons
import { Check } from 'lucide-react';

// API e Hooks
import { api } from '@/services/api';
import { useGenerateDesafioWithAI } from '@/features/quizzes-feature';
import type { DesafioAIRequest } from '@/features/quizzes-feature/hooks/use-desafio-ai-generator';
import { DesafioIaCard } from './-components/DesafioIaCard';

// Definição da Rota
export const Route = createFileRoute('/(app)/manage/challenges/create')({
    component: CreateChallengePage,
});

// Tipo do formulário inferido do schema
type ChallengeFormData = InferType<typeof challengeSchema>;

// Tipo de resposta da API (DesafioDTO)
type ApiChallengeResponse = {
  id: number;
  titulo: string;
  descricao: string;
  pontos: number;
}

// API de Criação (POST /desafios)
const createChallengeApi = async (data: ChallengeFormData): Promise<ApiChallengeResponse> => {
  const payload = {
    titulo: data.title,
    descricao: data.description,
    pontos: data.points,
    status: "ATIVO",
    criadoPorIa: false,
    turma_id: data.turmas && data.turmas.length > 0 ? data.turmas : undefined,
  };

  console.log('Criando desafio com (API Real):', payload);
  const response = await api.post<ApiChallengeResponse>('/desafios', payload);
  return response.data;
};

function CreateChallengePage() {
    const navigate = useNavigate();
    const queryClient = useQueryClient();

    // Hook para gerar desafio com IA
    const generateDesafioAI = useGenerateDesafioWithAI();

    const form = useForm<ChallengeFormData>({
        resolver: yupResolver(challengeSchema),
        defaultValues: {
            title: '',
            description: '',
            points: 0,
        },
    });

    // Função que chama a IA para gerar o desafio
    const handleGenerateAI = async (config: DesafioAIRequest) => {
        try {
            const generatedDesafio = await generateDesafioAI.mutateAsync({
                request: config,
            });

            // Preencher o formulário com os dados gerados pela IA
            form.setValue('title', generatedDesafio.titulo);
            form.setValue('description', generatedDesafio.descricao || '');
            form.setValue('points', generatedDesafio.pontos || 0);

            toast.success('Desafio gerado com sucesso!', {
                description: 'Revise os detalhes e clique em Salvar para criar o desafio.',
            });
        } catch (error: any) {
            console.error('Erro ao gerar desafio:', error);

            if (error.response?.status === 503) {
                toast.error('Serviço de IA indisponível', {
                    description: 'A API Key do OpenAI não está configurada. Entre em contato com o administrador.',
                });
            } else {
                toast.error('Erro ao gerar desafio', {
                    description: 'Não foi possível gerar o desafio com IA. Tente novamente.',
                });
            }
        }
    };

    // Mutation para criar o desafio (API real)
    const createMutation = useMutation({
        mutationFn: createChallengeApi,
        onSuccess: (newChallenge) => {
            toast.success('Desafio criado com sucesso!', {
                description: `Desafio "${newChallenge.titulo}" salvo.`
            });
            queryClient.invalidateQueries({ queryKey: ['challenges'] });
            navigate({ to: '/manage/challenges' });
        },
        onError: (error) => {
            toast.error('Erro ao criar desafio', { description: error.message });
        },
    });

    const onSubmit = (data: ChallengeFormData) => {
        createMutation.mutate(data);
    };

    return (
        <div className="container mx-auto max-w-2xl py-8">
            <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">

                    {/* 1. Container de Geração com IA */}
                    <DesafioIaCard
                        handleGenerateAI={handleGenerateAI}
                        isLoading={generateDesafioAI.isPending}
                    />

                    {/* 2. Container de Informações do Desafio */}
                   <Card>
                        <CardHeader>
                            <CardTitle>Informações do Desafio</CardTitle>
                            <CardDescription>
                                Preencha os detalhes da missão para seus alunos.
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <FormField
                                control={form.control}
                                name="title"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Título do Desafio</FormLabel>
                                        <FormControl>
                                            <Input {...field} placeholder="Ex: Missão: Plantar Feijão" />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                            <FormField
                                control={form.control}
                                name="description"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Descrição / Instruções</FormLabel>
                                        <FormControl>
                                            <Textarea
                                                {...field}
                                                placeholder="Descreva o que o aluno precisa fazer e qual evidência ele deve enviar."
                                                rows={5}
                                            />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                            <FormField
                                control={form.control}
                                name="points"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Pontuação</FormLabel>
                                        <FormControl>
                                            <Input type="number" {...field} placeholder="Ex: 100" />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                            <FormField
                                control={form.control}
                                name="turmas"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Turmas Vinculadas (Opcional)</FormLabel>
                                        <FormControl>
                                            <TurmaMultipleSelector
                                                selectedIds={(field.value || []) as number[]}
                                                onChange={field.onChange}
                                            />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                        </CardContent>
                    </Card>

                    {/* 3. Botão de Criação */}
                    <Button type="submit" size="lg" className="w-full" disabled={createMutation.isPending}>
                        <Check className="mr-2 h-5 w-5" />
                        {createMutation.isPending ? 'Salvando...' : 'Salvar e Criar Desafio'}
                    </Button>
                </form>
            </Form>
        </div>
    );
}

