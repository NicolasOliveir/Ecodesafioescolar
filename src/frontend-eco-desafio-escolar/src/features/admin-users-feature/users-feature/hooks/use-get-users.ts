import { COOKIE_NAMES, QUERY_KEYS } from '@/constants.ts';
import { api } from '@/services/api.ts';
import { isAxiosError } from 'axios';
import Cookies from 'js-cookie';
import { useQuery } from '@tanstack/react-query';
import type { User } from '@/pages/(app)/admin/users/-components/user-columns';
import {useSession} from "@/features/auth-feature/contexts/useSession.tsx";

export function useGetUsuarios() {
    const session = useSession(); // Hook movido para o componente
    const role = session.session.role;
    const userId = session.session.id;

    return useQuery({
        queryKey: [QUERY_KEYS.USUARIOS, role, userId],
        queryFn: () => getUsuarios(role, userId),
    });
}

export async function getUsuarios(
    role: string,
    userId: number
): Promise<User[]> {
    try {
        const cookies = Cookies.get(COOKIE_NAMES.AUTH_TOKEN);
        if (!cookies) {
            throw new Error('No session token found');
        }

        let response;

        if (role === 'ADMINISTRADOR') {
            response = await api.get<UsuarioDTO[]>('api/usuarios');
        } else if (role === 'GESTOR_ESCOLA') {
            response = await api.get<UsuarioDTO[]>(`api/usuarios/gestor/${userId}`);
        } else {
            throw new Error('Role não autorizada');
        }

        return response.data.map((item: UsuarioDTO, index: number) => ({
            id: item.id_usuario?.toString() || index.toString(),
            loginId: item.id_login?.toString() || index.toString(),
            fullName: item.nome || '',
            email: item.email || '',
            role: item.perfil || '',
        }));
    } catch (error) {
        if (isAxiosError(error)) {
            throw new Error(
                error.response?.data?.message || 'Erro ao buscar usuários',
            );
        }
        throw error;
    }
}