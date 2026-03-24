import {useMemo} from 'react';
import {createFileRoute} from '@tanstack/react-router';
import {useQuery} from '@tanstack/react-query';
import {api} from '@/services/api';
import {useSession} from '@/features/auth-feature/contexts/useSession';
import {Tabs, TabsContent, TabsList, TabsTrigger} from '@/components/ui/tabs';
import {
    ChallengeCard,
    type StudentChallenge,
} from './-components/ChallengeCard';

// 3. Tipo de dado do DTO (Desafio)
type DesafioDTO = {
    id: number;
    titulo: string;
    descricao: string;
    pontos: number;
    status: string; // "ATIVO" ou "ARQUIVADO"
};

// 4. Tipo de dado do DTO (Submissao)
type SubmissaoDTO = {
    id: number;
    status: boolean; // true = validado, false = pendente
    correta: boolean | null; // true = aprovado, false = rejeitado
    desafioId: number;
    usuarioId: number;
}

// 5. API Real (Combinada) - Agora recebe o ID do usuário (number)
const fetchMyChallengesApi = async (userId: number): Promise<StudentChallenge[]> => {
    console.log(`Buscando desafios e submissões para o usuário ID: ${userId}...`);

    try {
        // Chamada 1: Buscar todos os desafios do usuário (CRÍTICA - deve funcionar)
        let allChallenges: DesafioDTO[] = [];
        try {
            const desafiosResponse = await api.get<DesafioDTO[]>(`/desafios/usuario/${userId}`);
            allChallenges = desafiosResponse.data || [];
            console.log(`Desafios encontrados: ${allChallenges.length}`);
        } catch (error) {
            console.error('Erro ao buscar desafios:', error);
            throw error; // Se desafios falhar, a tela não carrega (é esperado)
        }

        // Chamada 2: Buscar todas as submissões do usuário (OPCIONAL - pode falhar)
        let allSubmissions: SubmissaoDTO[] = [];
        try {
            const submissoesResponse = await api.get<SubmissaoDTO[]>(`/submissao-desafios/usuario/${userId}`);
            allSubmissions = submissoesResponse.data || [];
            console.log(`Submissões encontradas: ${allSubmissions.length}`);
        } catch (error) {
            console.warn('Erro ao buscar submissões (será assumido que não há submissões):', error);
            // Se submissões falhar, continua com array vazio
            allSubmissions = [];
        }

        // 6. Filtrar submissões apenas deste usuário (usando o ID real)
        // Garantir que allSubmissions seja sempre um array
        const mySubmissions = Array.isArray(allSubmissions)
            ? allSubmissions.filter(sub => sub.usuarioId === userId)
            : [];

        console.log(`Submissões do usuário: ${mySubmissions.length}`);

        // 7. Mapear e combinar os dados
        return allChallenges
            // 7.1 Apenas desafios ATIVOS ou NULOS (recém-criados)
            .filter(desafio => desafio.status === 'ATIVO' || desafio.status === null)
            .map(desafio => {
                // 7.2 Encontrar a submissão deste aluno para este desafio
                const submission = mySubmissions.find(s => s.desafioId === desafio.id);

                let status: StudentChallenge['status'] = 'AVAILABLE';

                if (submission) {
                    // Se o desafio foi validado (status = true)
                    if (submission.status === true) {
                        // Verificar se foi aprovado ou rejeitado
                        if (submission.correta === true) {
                            status = 'APPROVED';
                        } else if (submission.correta === false) {
                            status = 'REJECTED';
                        } else {
                            // status=true mas correta=null (caso raro)
                            status = 'PENDING';
                        }
                    } else {
                        // Se status não é true (false, null, undefined), está pendente
                        status = 'PENDING';
                    }
                }

                return {
                    id: String(desafio.id),
                    title: desafio.titulo,
                    description: desafio.descricao,
                    points: desafio.pontos,
                    status: status, // O status calculado
                };
            });
    } catch (error) {
        console.error('Erro crítico ao buscar desafios:', error);
        throw error;
    }
};
// --- FIM DA MODIFICAÇÃO ---

// Definição da Rota
export const Route = createFileRoute('/(app)/challenges/')({
    component: StudentChallengesPage,
});

function StudentChallengesPage() {
    const {session} = useSession();
    const userId = session?.id;

    const {data: challenges} = useQuery({
        queryKey: ['studentChallenges', userId],
        queryFn: () => fetchMyChallengesApi(userId!), // O '!' é seguro por causa do 'enabled'
        enabled: !!userId, // 11. A query SÓ roda se userId for um número válido
        staleTime: 0, // Sempre buscar dados frescos após invalidação
    });

    const {available, pending, completed} = useMemo(() => {
        const available: StudentChallenge[] = [];
        const pending: StudentChallenge[] = [];
        const completed: StudentChallenge[] = [];

        challenges?.forEach((challenge) => {
            if (challenge.status === 'AVAILABLE') {
                available.push(challenge);
            } else if (challenge.status === 'PENDING') {
                pending.push(challenge);
            } else {
                completed.push(challenge); // 'APPROVED' e 'REJECTED'
            }
        });
        return {available, pending, completed};
    }, [challenges]);

    return (
        <div className="container mx-auto max-w-4xl py-8">
            <div className="mb-6">
                <h1 className="text-3xl font-bold">Meus Desafios</h1>
                <p className="text-muted-foreground">
                    Participe, envie suas evidências e ganhe pontos!
                </p>
            </div>

            <Tabs defaultValue="available">
                <TabsList className="mb-4">
                    <TabsTrigger value="available">
                        Disponíveis ({available.length})
                    </TabsTrigger>
                    <TabsTrigger value="pending">
                        Pendentes ({pending.length})
                    </TabsTrigger>
                    <TabsTrigger value="completed">
                        Concluídos ({completed.length})
                    </TabsTrigger>
                </TabsList>

                {/* Aba de Desafios Disponíveis */}
                <TabsContent value="available">
                    <div className="grid gap-4 md:grid-cols-2">
                        {available.length > 0 ? (
                            available.map((challenge) => (
                                <ChallengeCard key={challenge.id} challenge={challenge}/>
                            ))
                        ) : (
                            <p>Nenhum desafio disponível no momento. Volte em breve!</p>
                        )}
                    </div>
                </TabsContent>

                {/* Aba de Desafios Pendentes */}
                <TabsContent value="pending">
                    <div className="grid gap-4 md:grid-cols-2">
                        {pending.length > 0 ? (
                            pending.map((challenge) => (
                                <ChallengeCard key={challenge.id} challenge={challenge}/>
                            ))
                        ) : (
                            <p>Você não possui desafios aguardando validação.</p>
                        )}
                    </div>
                </TabsContent>

                {/* Aba de Desafios Concluídos */}
                <TabsContent value="completed">
                    <div className="grid gap-4 md:grid-cols-2">
                        {completed.length > 0 ? (
                            completed.map((challenge) => (
                                <ChallengeCard key={challenge.id} challenge={challenge}/>
                            ))
                        ) : (
                            <p>Você ainda não completou nenhum desafio.</p>
                        )}
                    </div>
                </TabsContent>
            </Tabs>
        </div>
    );
}