import { COOKIE_NAMES, QUERY_KEYS } from '@/constants';
import { useQuery } from '@tanstack/react-query';
import { isAxiosError } from 'axios';
import Cookies from 'js-cookie';
import { type Session } from '../interfaces/auth-models.interface';

export function useGetSession() {
  return useQuery<Session>({
    queryKey: [QUERY_KEYS.SESSION],
    queryFn: () => getSession(),
    retry: (failureCount, error) => {
      if (isAxiosError(error) && error?.response?.status === 401) return false;
      return failureCount < 3;
    },
  });
}

export async function getSession(): Promise<Session> {
  const sessionCookie = Cookies.get(COOKIE_NAMES.SESSION_TOKEN);

  if (!sessionCookie) {
    throw new Error('No session token found');
  }

  try {
    // A sessão está armazenada como JSON no cookie
    const session: Session = JSON.parse(sessionCookie);

    // Validar campos obrigatórios
    if (!session.id || !session.email || !session.role) {
      throw new Error('Invalid session data');
    }

    return session;
  } catch (error) {
    // Se não conseguir fazer parse ou sessão inválida, limpa o cookie
    Cookies.remove(COOKIE_NAMES.SESSION_TOKEN);
    throw new Error('Invalid session token');
  }
}
