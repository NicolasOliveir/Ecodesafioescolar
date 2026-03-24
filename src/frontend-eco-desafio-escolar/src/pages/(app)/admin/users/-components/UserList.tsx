import { Button } from '@/components/ui/button';
import { ClientTable } from '@/components/ui/client-table/ClientTable';
import { Link } from '@tanstack/react-router';
import { PlusCircle } from 'lucide-react';
import { columns } from './user-columns';
import { useGetUsuarios } from '@/features/admin-users-feature/users-feature/hooks/use-get-users.ts';

export function UserList() {
  const { data: users, isLoading } = useGetUsuarios();

  return (
    <div>
      <div className="flex items-center justify-between py-4">
        <div>
          <h1 className="text-2xl font-bold">Gerenciamento de Usuários</h1>
          <p className="text-muted-foreground">
            Liste, edite e crie novos usuarios.
          </p>
        </div>
        <Button asChild>
          <Link to="/admin/users/create">
            <PlusCircle className="mr-2 h-4 w-4" />
            Novo Usuário
          </Link>
        </Button>
      </div>
      <ClientTable columns={columns} data={users || []} isLoading={isLoading} />
    </div>
  );
}
