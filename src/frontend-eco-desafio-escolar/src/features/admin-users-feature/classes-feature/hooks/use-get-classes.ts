import { QUERY_KEYS } from '@/constants.ts';
import { api } from '@/services/api.ts';
import { useQuery } from '@tanstack/react-query';
import type { ClassDTO } from '../interfaces/class.dto.interface';
import type { Class } from '../interfaces/class.models.interface';

export function useGetClasses() {
  return useQuery({
    queryKey: [QUERY_KEYS.TURMAS, 'classes'],
    queryFn: getClasses,
  });
}

export function useGetClassByUser(userId?: number) {
    return useQuery({
        queryKey: [QUERY_KEYS.TURMAS, 'classes'],
        queryFn: () => getClassByUser(userId),
        enabled: !!userId, // só executa a query se userId estiver definido
    });
}


export function useGetClassesBySchool(schoolId?: string) {
  return useQuery({
    queryKey: [QUERY_KEYS.TURMAS, 'classes', 'school', schoolId],
    queryFn: () => getClassesBySchool(schoolId!),
    enabled: !!schoolId, // só executa a query se schoolId estiver definido
  });
}

export async function getClasses(): Promise<Class[]> {
  try {
    const response = await api.get<ClassDTO[]>('/turmas');

    return response.data.map((turma) => ({
      id: turma.id_turma.toString(),
      name: turma.nome,
      year: turma.ano,
      shift: turma.turno,
      schoolId: turma.escola_id?.toString(),
      teacherId: turma.professor_id?.toString(),
      active: turma.ativo,
    }));
  } catch (error) {
    console.error('Erro ao buscar turmas:', error);
    throw error;
  }
}

export async function getClassByUser(userId: number | undefined): Promise<ClassDTO> {
    try {
        const response = await api.get<ClassDTO>(`/turmas/usuario/${userId}`);
        return response.data;
    }catch(error){
        console.error('Erro ao buscar turma por idUsuario:', error);
        throw error;
    }
}

export async function getClassesBySchool(schoolId: string): Promise<Class[]> {
  try {
    const response = await api.get<ClassDTO[]>(`/turmas/escola/${schoolId}`);

    return response.data.map((turma) => ({
      id: turma.id_turma.toString(),
      name: turma.nome,
      year: turma.ano,
      shift: turma.turno,
      schoolId: turma.escola_id?.toString(),
      teacherId: turma.professor_id?.toString(),
      active: turma.ativo,
    }));
  } catch (error) {
    console.error('Erro ao buscar turmas por escola:', error);
    throw error;
  }
}

