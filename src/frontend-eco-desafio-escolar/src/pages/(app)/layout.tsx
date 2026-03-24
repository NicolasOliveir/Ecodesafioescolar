import { PageLoader } from '@/components/ui/PageLoader';
import { COOKIE_NAMES } from '@/constants';
import { SessionProvider } from '@/features/auth-feature/contexts/useSession';
import { getSession } from '@/features/auth-feature/hooks/use-get-session';
import { checkRoutePermission } from '@/utils/auth-permissions';
import { createFileRoute, Outlet, redirect } from '@tanstack/react-router';
import Cookies from 'js-cookie';
import { AppLayout } from './-components/AppLayout';
import { ConquistaNotification } from './-components/ConquistaNotification';

export const Route = createFileRoute('/(app)')({
  loader: async ({ location }) => {
    try {
      // 1. Tenta buscar a sessão do cookie
      const session = await getSession();
      if (!session) {
        throw new Error('Sessão não encontrada');
      }

      const role = session.role;
      const path = location.pathname;

      // 2. VALIDA A ROTA
      if (!checkRoutePermission(role, path)) {
        console.warn(`Acesso negado para ${role} na rota ${path}`);
        throw redirect({ to: '/403', replace: true });
      }

      // 3. Se permitido, retorna a sessão e outros dados para o componente
      return {
        session,
        avatarUrl: undefined,
      };
    } catch (error) {
      // Se for um redirect do TanStack Router, relança
      if (error && typeof error === 'object' && 'location' in error) {
        throw error;
      }

      // Qualquer outro erro (sessão inválida, etc.), redireciona para o login
      throw redirect({
        to: '/sign-in',
        search: { redirect: location.href },
        replace: true,
      });
    }
  },
  pendingComponent: PageLoader,
  errorComponent: ({ error }) => {
    // Se for redirect, mostra loader
    if (error && typeof error === 'object' && 'location' in error) {
      return <PageLoader />;
    }

    return (
      <div className="flex h-screen items-center justify-center">
        <h1>
          Erro:{' '}
          {error instanceof Error
            ? error.message
            : 'Um erro inesperado ocorreu.'}
        </h1>
      </div>
    );
  },
  component: AppRootLayoutComponent,
});

function AppRootLayoutComponent() {
  const { session, avatarUrl } = Route.useLoaderData();

  const logout = () => {
    // Limpar cookie e redirecionar
    Cookies.remove(COOKIE_NAMES.SESSION_TOKEN);
    window.location.href = '/sign-in';
  };

  const checkPermission = (_permission: unknown) => {
    // Implementar lógica de permissão se necessário
    return true;
  };

  return (
    <SessionProvider
      value={{
        session,
        avatar: avatarUrl,
        checkPermission,
        logout,
      }}
    >
      <ConquistaNotification />
      <AppLayout>
        <Outlet />
      </AppLayout>
    </SessionProvider>
  );
}
