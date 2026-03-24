import { useMutation } from '@tanstack/react-query';
import Cookies from 'js-cookie';
import type { SignInRequest } from '../interfaces/auth.dto.interface';
import { api } from '@/services/api.ts';
import { COOKIE_NAMES } from '@/constants';
import { type Session, TipoUsuario } from '../interfaces/auth-models.interface';

export function useSignIn() {
  return useMutation({
    mutationFn: signIn,
  });
}

async function signIn(credentials: SignInRequest): Promise<Session> {
  const response = await api.post<{ token: string; session: any }>('/login', {
    email: credentials.email,
    senha: credentials.password, // Backend espera "senha"
  });

  // Extrair token e session da resposta (backend retorna direto, não dentro de "data")
  const { token, session } = response.data;

  // Salvar o token JWT em um cookie separado
  Cookies.set(COOKIE_NAMES.AUTH_TOKEN, token, {
    expires: 7, // 7 dias
  });

  // Converter SessionData para Session (ajustar role para enum)
  const sessionTyped: Session = {
    id: session.id,
    nome: session.nome,
    email: session.email,
    role: session.role as TipoUsuario, // Converter string para enum
    pontos: session.pontos, // Backend retorna "pontos"
    turmas: session.turmas, // Backend retorna "turmas" (array)
  };

  // Salvar sessão completa no cookie
  Cookies.set(COOKIE_NAMES.SESSION_TOKEN, JSON.stringify(sessionTyped), {
    expires: 7,
  });

  return sessionTyped;
}
