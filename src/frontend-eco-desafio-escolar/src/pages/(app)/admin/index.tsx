import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { UserList } from './users/-components/UserList';
import { ClassList } from './classes/ClassList';
import { SchoolList } from './schools/SchoolList';
import { createFileRoute, useNavigate } from '@tanstack/react-router';
import {
  adminSearchSchema,
  type AdminSearchParams,
} from '@/schemas/admin-search-schema';
import {useSession} from "@/features/auth-feature/contexts/useSession.tsx";


export const Route = createFileRoute('/(app)/admin/')({
  component: AdminPage,
  validateSearch: (search) => adminSearchSchema.validateSync(search),
});

function AdminPage() {
  const navigate = useNavigate({ from: Route.fullPath });
  const { tab } = Route.useSearch();
  const activeTab = tab || 'usuarios';
  const { session } = useSession();

  const isGestorEscola = session?.role === 'GESTOR_ESCOLA';

      const onTabChange = (newTabValue: string) => {
    navigate({
      search: (prev) => ({
        ...prev,
        tab: newTabValue as AdminSearchParams['tab'],
      }),
      replace: true,
    });
  };

  return (
    <div className="container mx-auto py-8">
      <div className="mb-6">
        <h1 className="text-3xl font-bold">Gerenciamento da Plataforma</h1>
        <p className="text-muted-foreground">
          Gerencie usuários, turmas e escolas cadastradas na plataforma.
        </p>
      </div>
      <Tabs value={activeTab} onValueChange={onTabChange}>
        <TabsList className="mb-4">
          <TabsTrigger value="usuarios">
            Usuários
          </TabsTrigger>
          <TabsTrigger value="turmas">Turmas</TabsTrigger>
            {!isGestorEscola && (
                <TabsTrigger value="escolas">Escolas</TabsTrigger>
            )}
        </TabsList>
        <TabsContent value="usuarios">
          <UserList />
        </TabsContent>
        <TabsContent value="turmas">
          <ClassList />
        </TabsContent>
          {!isGestorEscola && (
              <TabsContent value="escolas">
                  <SchoolList />
              </TabsContent>
          )}

      </Tabs>
    </div>
  );
}
