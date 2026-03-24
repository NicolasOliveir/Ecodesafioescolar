import { api } from '@/services/api';
import type { GestorEscolaDTO } from '@/features/auth-feature/interfaces/auth.dto.interface';

/**
 * Service para gerenciar Gestores de Escola
 */

export interface CreateGestorEscolaRequest {
  nome: string;
  email: string;
  ativo?: boolean;
  data_nascimento: string;
  escola_id: number; // Obrigatório
}

export interface UpdateGestorEscolaRequest {
  nome?: string;
  email?: string;
  ativo?: boolean;
  data_nascimento?: string;
}

/**
 * Criar um novo gestor de escola
 */
export async function createGestorEscola(
  data: CreateGestorEscolaRequest
): Promise<GestorEscolaDTO> {
  const response = await api.post<GestorEscolaDTO>('/api/gestores-escola', data);
  return response.data;
}

/**
 * Buscar gestor por ID
 */
export async function getGestorEscolaById(id: number): Promise<GestorEscolaDTO> {
  const response = await api.get<GestorEscolaDTO>(`/api/gestores-escola/${id}`);
  return response.data;
}

/**
 * Listar todos os gestores
 */
export async function getAllGestoresEscola(): Promise<GestorEscolaDTO[]> {
  const response = await api.get<GestorEscolaDTO[]>('/api/gestores-escola');
  return response.data;
}

/**
 * Listar gestores por escola
 */
export async function getGestoresEscolaByEscola(escolaId: number): Promise<GestorEscolaDTO[]> {
  const response = await api.get<GestorEscolaDTO[]>(`/api/gestores-escola/escola/${escolaId}`);
  return response.data;
}

/**
 * Listar apenas gestores ativos
 */
export async function getGestoresEscolaAtivos(): Promise<GestorEscolaDTO[]> {
  const response = await api.get<GestorEscolaDTO[]>('/api/gestores-escola/ativos');
  return response.data;
}

/**
 * Atualizar gestor
 */
export async function updateGestorEscola(
  id: number,
  data: UpdateGestorEscolaRequest
): Promise<GestorEscolaDTO> {
  const response = await api.put<GestorEscolaDTO>(`/api/gestores-escola/${id}`, data);
  return response.data;
}

/**
 * Deletar gestor
 */
export async function deleteGestorEscola(id: number): Promise<void> {
  await api.delete(`/api/gestores-escola/${id}`);
}

/**
 * Desativar gestor (soft delete)
 */
export async function desativarGestorEscola(id: number): Promise<GestorEscolaDTO> {
  const response = await api.patch<GestorEscolaDTO>(`/api/gestores-escola/${id}/desativar`);
  return response.data;
}

/**
 * Ativar gestor
 */
export async function ativarGestorEscola(id: number): Promise<GestorEscolaDTO> {
  const response = await api.patch<GestorEscolaDTO>(`/api/gestores-escola/${id}/ativar`);
  return response.data;
}

