import {yupResolver} from '@hookform/resolvers/yup';
import {useQuery, useQueryClient} from '@tanstack/react-query';
import {createFileRoute} from '@tanstack/react-router';
import {useEffect, useState} from 'react';
import {useForm} from 'react-hook-form';
import {toast} from 'sonner';
import {object, string, date, array, mixed, type InferType} from 'yup';
import {Alert, AlertDescription, AlertTitle} from '@/components/ui/alert';
import {Button} from '@/components/ui/button';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import {
    Dialog,
    DialogClose,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from '@/components/ui/form';
import {Input} from '@/components/ui/input';
import {RadioGroup, RadioGroupItem} from '@/components/ui/radio-group';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import {
    AtSign,
    Check,
    Copy,
    Info,
    User,
    Calendar,
    Building2,
    Users,
} from 'lucide-react';

// Importar hooks e componentes das features
import {
    useGetGestorEscolaId,
    useGetSchools
} from '@/features/admin-users-feature/schools-feature/hooks/use-get-schools';
import {useGetClassesBySchool} from '@/features/admin-users-feature/classes-feature/hooks/use-get-classes';
import {
    useCreateUser,
    type CreateUserResponse,
} from '@/features/admin-users-feature/users-feature/hooks/use-create-user';
import {MultipleClassSelector} from '@/features/admin-users-feature/classes-feature/components/MultipleClassSelector';
import {useSession} from "@/features/auth-feature/contexts/useSession.tsx";

// --- Definição da Rota (TanStack Router) ---
export const Route = createFileRoute('/(app)/admin/users/create')({
    component: CreateUserPage,
});

// --- Validação (Yup) ---
const schema = object({
    role: string()
        .oneOf(['PROFESSOR', 'ADMINISTRADOR', 'ALUNO', 'GESTOR_ESCOLA'])
        .required('O perfil é obrigatório'),
    fullName: string().required('O nome completo é obrigatório'),
    email: string().email('Email inválido').required('O email é obrigatório'),
    data_nascimento: date()
        .required('A data de nascimento é obrigatória')
        .max(new Date()),
    id_escola: string().required('A escola é obrigatória'),
    id_turma: mixed().when('role', {
        is: (val: string) => val === 'ALUNO',
        then: (schema) => schema.required('A turma é obrigatória para alunos'),
        otherwise: (schema) => schema.notRequired(),
    }),
    id_turmas: mixed().when('role', {
        is: (val: string) => val === 'PROFESSOR',
        then: () => array().of(string()).min(1, 'Selecione ao menos uma turma'),
        otherwise: () => array().notRequired(),
    }),
});

type FormData = InferType<typeof schema>;

// --- Componente Principal ---
function CreateUserPage() {
    const [createdUser, setCreatedUser] = useState<CreateUserResponse | null>(
        null,
    );
    const [copied, setCopied] = useState(false);

    const form = useForm<FormData>({
        resolver: yupResolver(schema),
        defaultValues: {
            role: 'PROFESSOR',
            fullName: '',
            email: '',
            data_nascimento: undefined,
            id_escola: '',
            id_turma: '',
            id_turmas: [],
        },
    });

    const session = useSession();
    const isGestorEscola = session.session.role === 'GESTOR_ESCOLA';

    // Buscar escola do gestor se for GESTOR_ESCOLA
    const {data: gestorEscolaId, isLoading: isLoadingGestorEscola} = useGetGestorEscolaId(
        isGestorEscola ? session.session.id : undefined
    );

    // Definir escola automaticamente para gestor
    const selectedSchoolId = isGestorEscola
        ? gestorEscolaId?.toString()
        : form.watch('id_escola');

    const selectedRole = form.watch('role');

// Hooks da feature
    const {data: schools, isLoading: isLoadingSchools} = useGetSchools();
    const {data: classes, isLoading: isLoadingClasses} =
        useGetClassesBySchool(selectedSchoolId);
    const createUserMutation = useCreateUser();
    useEffect(() => {
        if (isGestorEscola && gestorEscolaId) {
            form.setValue('id_escola', gestorEscolaId.toString());
        }
    }, [isGestorEscola, gestorEscolaId, form]);

    function copyToClipboard() {
        if (createdUser?.senhaProvisoria) {
            navigator.clipboard.writeText(createdUser.senhaProvisoria);
            toast.success('Senha copiada para a área de transferência!');
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        }
    }

    function onSubmit(data: FormData) {
        const payload = {
            role: data.role as 'PROFESSOR' | 'ALUNO' | 'ADMINISTRADOR' | 'GESTOR_ESCOLA',
            nome: data.fullName,
            email: data.email,
            data_nascimento: data.data_nascimento.toISOString(),
            escola_id: parseInt(String(data.id_escola), 10),
            turma_id: data.id_turma ? parseInt(String(data.id_turma), 10) : undefined,
            turmas_ids: data.id_turmas?.map((id) => parseInt(id, 10)),
        };

        createUserMutation.mutate(payload, {
            onSuccess: (newUser) => {
                toast.success('Usuário criado com sucesso!', {
                    description: `A conta para ${newUser.nome} foi criada.`,
                });
                setCreatedUser(newUser);
                form.reset();
            },
            onError: (error) => {
                toast.error('Erro ao criar usuário', {
                    description: (error as Error).message,
                });
            },
        });
    }

    const isLoading =
        createUserMutation.isPending || isLoadingSchools || isLoadingClasses;

    return (
        <>
            <Card className="mx-auto mt-8 w-full max-w-2xl">
                <CardHeader>
                    <CardTitle>Novo Usuário</CardTitle>
                    <CardDescription>
                        Crie contas para a plataforma (Professores, Alunos, etc.).
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <Form {...form}>
                        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                            {/* Campo de Perfil */}
                            <FormField
                                control={form.control}
                                name="role"
                                render={({field}) => (
                                    <FormItem className="space-y-3">
                                        <FormLabel>Perfil do Usuário</FormLabel>
                                        <FormControl>
                                            <RadioGroup
                                                onValueChange={field.onChange}
                                                defaultValue={field.value}
                                                className="grid grid-cols-2 gap-4"
                                            >
                                                <FormItem className="flex items-center space-y-0 space-x-3">
                                                    <FormControl>
                                                        <RadioGroupItem value="PROFESSOR"/>
                                                    </FormControl>
                                                    <FormLabel className="font-normal">Professor</FormLabel>
                                                </FormItem>

                                                <FormItem className="flex items-center space-y-0 space-x-3">
                                                    <FormControl>
                                                        <RadioGroupItem value="ALUNO"/>
                                                    </FormControl>
                                                    <FormLabel className="font-normal">Aluno</FormLabel>
                                                </FormItem>

                                                {/* Ocultar ADMINISTRADOR e GESTOR_ESCOLA para gestor de escola */}
                                                {!isGestorEscola && (
                                                    <>
                                                        <FormItem className="flex items-center space-y-0 space-x-3">
                                                            <FormControl>
                                                                <RadioGroupItem value="ADMINISTRADOR"/>
                                                            </FormControl>
                                                            <FormLabel className="font-normal">
                                                                Administrador (Secretaria)
                                                            </FormLabel>
                                                        </FormItem>

                                                        <FormItem className="flex items-center space-y-0 space-x-3">
                                                            <FormControl>
                                                                <RadioGroupItem value="GESTOR_ESCOLA"/>
                                                            </FormControl>
                                                            <FormLabel className="font-normal">
                                                                Gestor de Escola
                                                            </FormLabel>
                                                        </FormItem>
                                                    </>
                                                )}
                                            </RadioGroup>
                                        </FormControl>
                                        <FormMessage/>
                                    </FormItem>
                                )}
                            />

                            {/* Select de Escola - Desabilitado para Gestor */}
                            <FormField
                                control={form.control}
                                name="id_escola"
                                render={({field}) => (
                                    <FormItem>
                                        <FormLabel>Escola</FormLabel>
                                        <Select
                                            onValueChange={(value) => {
                                                field.onChange(value);
                                                form.setValue('id_turma', '');
                                                form.setValue('id_turmas', []);
                                            }}
                                            value={field.value}
                                            disabled={isLoadingSchools || isGestorEscola || isLoadingGestorEscola}
                                        >
                                            <FormControl>
                                                <div className="relative">
                                                    <Building2
                                                        className="text-muted-foreground absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2"/>
                                                    <SelectTrigger className="pl-10">
                                                        <SelectValue
                                                            placeholder={
                                                                isLoadingSchools || isLoadingGestorEscola
                                                                    ? 'Carregando...'
                                                                    : isGestorEscola
                                                                        ? 'Escola atribuída automaticamente'
                                                                        : 'Selecione uma escola'
                                                            }
                                                        />
                                                    </SelectTrigger>
                                                </div>
                                            </FormControl>
                                            <SelectContent>
                                                {schools?.map((school) => (
                                                    <SelectItem key={school.id} value={school.id}>
                                                        {school.name}
                                                    </SelectItem>
                                                ))}
                                            </SelectContent>
                                        </Select>
                                        <FormMessage/>
                                    </FormItem>
                                )}
                            />

                            {/* Turma: single for ALUNO, multi for PROFESSOR */}
                            {selectedRole === 'ALUNO' && (
                                <FormField
                                    control={form.control}
                                    name="id_turma"
                                    render={({field}) => (
                                        <FormItem>
                                            <FormLabel>Turma</FormLabel>
                                            <Select
                                                onValueChange={field.onChange}
                                                value={field.value}
                                                disabled={isLoadingClasses || !selectedSchoolId}
                                            >
                                                <FormControl>
                                                    <div className="relative">
                                                        <Users
                                                            className="text-muted-foreground absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2"/>
                                                        <SelectTrigger className="pl-10">
                                                            <SelectValue
                                                                placeholder={
                                                                    !selectedSchoolId
                                                                        ? 'Selecione uma escola primeiro'
                                                                        : isLoadingClasses
                                                                            ? 'Carregando...'
                                                                            : 'Selecione uma turma'
                                                                }
                                                            />
                                                        </SelectTrigger>
                                                    </div>
                                                </FormControl>
                                                <SelectContent>
                                                    {classes?.map((turma) => (
                                                        <SelectItem key={turma.id} value={turma.id}>
                                                            {turma.name}
                                                            {turma.year &&
                                                                turma.shift &&
                                                                ` (${turma.year} - ${turma.shift})`}
                                                        </SelectItem>
                                                    ))}
                                                </SelectContent>
                                            </Select>
                                            <FormMessage/>
                                        </FormItem>
                                    )}
                                />
                            )}

                            {selectedRole === 'PROFESSOR' && (
                                <FormField
                                    control={form.control}
                                    name="id_turmas"
                                    render={({field}) => (
                                        <FormItem>
                                            <FormLabel>Turmas (pode selecionar várias)</FormLabel>
                                            <FormControl>
                                                <div>
                                                    {!selectedSchoolId ? (
                                                        <div
                                                            className="text-muted-foreground rounded-md border p-4 text-sm">
                                                            Selecione uma escola primeiro
                                                        </div>
                                                    ) : (
                                                        <MultipleClassSelector
                                                            classes={classes || []}
                                                            selectedIds={field.value || []}
                                                            onChange={field.onChange}
                                                            disabled={isLoadingClasses}
                                                        />
                                                    )}
                                                </div>
                                            </FormControl>
                                            <FormMessage/>
                                        </FormItem>
                                    )}
                                />
                            )}

                            {/* Campo de Nome Completo */}
                            <FormField
                                control={form.control}
                                name="fullName"
                                render={({field}) => (
                                    <FormItem>
                                        <FormLabel>Nome Completo</FormLabel>
                                        <FormControl>
                                            <div className="relative">
                                                <User
                                                    className="text-muted-foreground absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2"/>
                                                <Input
                                                    placeholder="Nome Sobrenome"
                                                    {...field}
                                                    className="pl-10"
                                                />
                                            </div>
                                        </FormControl>
                                        <FormMessage/>
                                    </FormItem>
                                )}
                            />

                            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                                {/* Campo de Email */}
                                <FormField
                                    control={form.control}
                                    name="email"
                                    render={({field}) => (
                                        <FormItem>
                                            <FormLabel>Email de Acesso</FormLabel>
                                            <FormControl>
                                                <div className="relative">
                                                    <AtSign
                                                        className="text-muted-foreground absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2"/>
                                                    <Input
                                                        type="email"
                                                        placeholder="usuario@escola.com"
                                                        {...field}
                                                        className="pl-10"
                                                    />
                                                </div>
                                            </FormControl>
                                            <FormMessage/>
                                        </FormItem>
                                    )}
                                />

                                {/* Campo Data de Nascimento */}
                                <FormField
                                    control={form.control}
                                    name="data_nascimento"
                                    render={({field}) => (
                                        <FormItem>
                                            <FormLabel>Data de Nascimento</FormLabel>
                                            <FormControl>
                                                <div className="relative">
                                                    <Calendar
                                                        className="text-muted-foreground absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2"/>
                                                    <Input
                                                        type="date"
                                                        {...field}
                                                        className="pl-10"
                                                        value={
                                                            field.value
                                                                ? new Date(field.value)
                                                                    .toISOString()
                                                                    .split('T')[0]
                                                                : ''
                                                        }
                                                        onChange={(e) =>
                                                            field.onChange(e.target.valueAsDate)
                                                        }
                                                    />
                                                </div>
                                            </FormControl>
                                            <FormMessage/>
                                        </FormItem>
                                    )}
                                />
                            </div>

                            <Alert>
                                <Info className="h-4 w-4"/>
                                <AlertTitle>Senha Gerada Automaticamente</AlertTitle>
                                <AlertDescription>
                                    Uma senha provisória será gerada e exibida após a criação. O
                                    usuário deverá alterá-la no primeiro login.
                                </AlertDescription>
                            </Alert>

                            <Button type="submit" className="w-full" disabled={isLoading}>
                                {isLoading ? 'Criando...' : 'Criar Usuário'}
                            </Button>
                        </form>
                    </Form>
                </CardContent>
            </Card>

            {/* Modal de Sucesso (com Senha Provisória) */}
            <Dialog
                open={!!createdUser}
                onOpenChange={(open) => {
                    if (!open) {
                        setCreatedUser(null);
                        setCopied(false);
                    }
                }}
            >
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Usuário Criado com Sucesso!</DialogTitle>
                        <DialogDescription>
                            A conta para **{createdUser?.nome}** foi criada.
                        </DialogDescription>
                    </DialogHeader>
                    <div className="space-y-2">
                        <p className="text-muted-foreground text-sm">
                            Copie a senha provisória e envie para o usuário:
                        </p>
                        <div className="flex w-full items-center space-x-2">
                            <Input
                                id="password"
                                value={createdUser?.senhaProvisoria || ''}
                                readOnly
                            />
                            <Button variant="outline" size="icon" onClick={copyToClipboard}>
                                {copied ? (
                                    <Check className="h-4 w-4 text-green-500"/>
                                ) : (
                                    <Copy className="h-4 w-4"/>
                                )}
                            </Button>
                        </div>
                    </div>
                    <DialogFooter>
                        <DialogClose asChild>
                            <Button>Fechar</Button>
                        </DialogClose>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </>
    );
}

export default CreateUserPage;
