import {yupResolver} from '@hookform/resolvers/yup';
// 1. Importar hooks do React-Query e Router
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
import {useForm} from 'react-hook-form';
import {toast} from 'sonner';
// 2. Importar o schema (Yup) e o React
import {object, string, number, array, type InferType} from 'yup';
import {useEffect, useMemo} from 'react';

// 3. Importar a API
import {api} from '@/services/api';

// shadcn/ui components
import {Button} from '@/components/ui/button';
import {Card, CardContent, CardDescription, CardHeader, CardTitle} from '@/components/ui/card';
import {Form, FormControl, FormField, FormItem, FormLabel, FormMessage} from '@/components/ui/form';
import {Input} from '@/components/ui/input';
import {Textarea} from '@/components/ui/textarea';
import {PageLoader} from '@/components/ui/PageLoader';
// 4. Importar o 'Select' para o campo 'status'
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';

// Icons
import {Check} from 'lucide-react';
import {TurmaMultipleSelector} from "@/components/TurmaMultipleSelector.tsx";

// --- Definição da Rota ---
export const Route = createFileRoute(
    '/(app)/manage/challenges/edit/$challengeId',
)({
    component: EditChallengePage,
});

const editChallengeSchema = object({
    title: string().required('O título é obrigatório'),
    description: string().required('A descrição é obrigatória'),
    points: number().typeError('Pontos devem ser um número').required('A pontuação é obrigatória'),
    status: string().oneOf(['ATIVO', 'ARQUIVADO']).required('O status é obrigatório'),
    turmas: array().of(number()).optional().defined(),
});
type EditChallengeFormData = InferType<typeof editChallengeSchema>;

const fetchChallengeById = async (id: string) => {
    console.log(`Buscando (GET) /desafios/${id}`);
    const response = await api.get(`/desafios/${id}`);
    return response.data;
};

const updateChallengeApi = async ({id,data,}: {
    id: string;
    data: EditChallengeFormData;
}) => {
    const payload = {
        titulo: data.title,
        descricao: data.description,
        pontos: data.points,
        status: data.status,
        turma_id: data.turmas && data.turmas.length > 0 ? data.turmas : undefined,
    };
    console.log('Atualizando desafio com payload:', payload);
    const response = await api.patch(`/desafios/${id}`, payload);
    return response.data;
};

function EditChallengePage() {
    const navigate = useNavigate();
    const queryClient = useQueryClient();
    const {challengeId} = useParams({from: Route.id});
    const {data: challengeData, isLoading} = useQuery({
        queryKey: ['challenges', challengeId],
        queryFn: () => fetchChallengeById(challengeId),
    });

    const defaultValues = useMemo(() => {
        console.log('🔍 challengeData recebido:', challengeData);
        console.log('🔍 challengeData.turmas:', challengeData?.turmas);
        console.log('🔍 challengeData.turma_id:', challengeData?.turma_id);

        const turmasIds = challengeData?.turmas?.map((t: any) => t.id_turma) || [];
        console.log('🔍 turmasIds processados:', turmasIds);

        return {
            title: challengeData?.titulo || '',
            description: challengeData?.descricao || '',
            points: challengeData?.pontos || 0,
            status: challengeData?.status || 'ATIVO',
            turmas: turmasIds,
        };
    }, [challengeData]);

    const form = useForm<EditChallengeFormData>({
        resolver: yupResolver(editChallengeSchema),
        defaultValues: defaultValues,
    });

    useEffect(() => {
        if (challengeData) {
            form.reset(defaultValues);
        }
    }, [challengeData, defaultValues, form.reset]);

    const updateMutation = useMutation({
        mutationFn: updateChallengeApi,
        onSuccess: () => {
            toast.success('Desafio atualizado com sucesso!');
            queryClient.invalidateQueries({queryKey: ['challenges']}); // Invalida a lista
            queryClient.invalidateQueries({queryKey: ['challenges', challengeId]}); // Invalida este item
            navigate({to: '/manage/challenges'}); // Ajuste se for outra rota
        },
        onError: (error) => {
            toast.error('Erro ao atualizar desafio', {description: error.message});
        },
    });

    const onSubmit = (data: EditChallengeFormData) => {
        updateMutation.mutate({id: challengeId, data});
    };

    if (isLoading) {
        return <PageLoader/>;
    }

    return (
        <div className="container mx-auto max-w-2xl py-8">
            <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">

                    {/* 12. Formulário (baseado no create.tsx) */}
                    <Card>
                        <CardHeader>
                            <CardTitle>Editar Desafio</CardTitle>
                            <CardDescription>
                                Ajuste os detalhes da missão para seus alunos.
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <FormField
                                control={form.control}
                                name="title"
                                render={({field}) => (
                                    <FormItem>
                                        <FormLabel>Título do Desafio</FormLabel>
                                        <FormControl>
                                            <Input {...field} placeholder="Ex: Missão: Plantar Feijão"/>
                                        </FormControl>
                                        <FormMessage/>
                                    </FormItem>
                                )}
                            />
                            <FormField
                                control={form.control}
                                name="description"
                                render={({field}) => (
                                    <FormItem>
                                        <FormLabel>Descrição / Instruções</FormLabel>
                                        <FormControl>
                                            <Textarea
                                                {...field}
                                                placeholder="Descreva o que o aluno precisa fazer e qual evidência ele deve enviar."
                                                rows={5}
                                            />
                                        </FormControl>
                                        <FormMessage/>
                                    </FormItem>
                                )}
                            />
                            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                                <FormField
                                    control={form.control}
                                    name="points"
                                    render={({field}) => (
                                        <FormItem>
                                            <FormLabel>Pontuação</FormLabel>
                                            <FormControl>
                                                <Input type="number" {...field} placeholder="Ex: 100"/>
                                            </FormControl>
                                            <FormMessage/>
                                        </FormItem>
                                    )}
                                />

                                {/* 13. NOVO CAMPO: Status */}
                                <FormField
                                    control={form.control}
                                    name="status"
                                    render={({field}) => (
                                        <FormItem>
                                            <FormLabel>Status</FormLabel>
                                            <Select onValueChange={field.onChange} value={field.value}>
                                                <FormControl>
                                                    <SelectTrigger>
                                                        <SelectValue placeholder="Selecione o status"/>
                                                    </SelectTrigger>
                                                </FormControl>
                                                <SelectContent>
                                                    <SelectItem value="ATIVO">Ativo</SelectItem>
                                                    <SelectItem value="ARQUIVADO">Arquivado</SelectItem>
                                                </SelectContent>
                                            </Select>
                                            <FormMessage/>
                                        </FormItem>
                                    )}
                                />
                            </div>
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

                    <Button type="submit" size="lg" className="w-full" disabled={updateMutation.isPending}>
                        <Check className="mr-2 h-5 w-5"/>
                        {updateMutation.isPending ? 'Salvando...' : 'Salvar Alterações'}
                    </Button>
                </form>
            </Form>
        </div>
    );
}