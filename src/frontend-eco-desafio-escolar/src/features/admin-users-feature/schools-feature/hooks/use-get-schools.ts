import { QUERY_KEYS } from '@/constants.ts';
import { api } from '@/services/api.ts';
import { useQuery } from '@tanstack/react-query';
import type { SchoolDTO } from '../interfaces/school.dto.interface';
import type { School } from '../interfaces/school.models.interface';

export function useGetSchools() {
  return useQuery({
    queryKey: [QUERY_KEYS.ESCOLAS, 'schools'],
    queryFn: getSchools,
  });
}

export async function getSchools(): Promise<School[]> {
  try {
    const response = await api.get<SchoolDTO[]>('/escolas');

    return response.data.map((school) => ({
      id: school.codigo_escola.toString(),
      name: school.nome,
      cnpj: school.cnpj,
      address: school.endereco,
      phone: school.telefone,
      email: school.email,
      active: school.ativo,
    }));
  } catch (error) {
    console.error('Erro ao buscar escolas:', error);
    throw error;
  }
}

export function useGetGestorEscolaId(loginId: number | undefined) {
    return useQuery({
        queryKey: ['gestor-escola-id', loginId],
        queryFn: async () => {
            const { data } = await api.get<number>(`/api/gestores-escola/escola-by-login/${loginId}`);
            return data;
        },
        enabled: !!loginId,
    });
}


