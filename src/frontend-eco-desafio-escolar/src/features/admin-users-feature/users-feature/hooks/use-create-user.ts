import { QUERY_KEYS } from '@/constants.ts';
import { api } from '@/services/api.ts';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import type { AlunoDTO } from '../interfaces/aluno.dto.interface';
import type { ProfessorDTO } from '../interfaces/professor.dto.interface';
import type { AdministradorDTO } from '../interfaces/administrador.dto.interface';
import type {GestorEscolaDTO} from "@/features/auth-feature/interfaces/auth.dto.interface.ts";

export type CreateUserPayload = {
  role: 'PROFESSOR' | 'ALUNO' | 'ADMINISTRADOR' | 'GESTOR_ESCOLA';
  nome: string;
  email: string;
  data_nascimento: string;
  escola_id: number;
  turma_id?: number; // Para ALUNO
  turmas_ids?: number[]; // Para PROFESSOR
};

export type CreateUserResponse = (AlunoDTO | ProfessorDTO | AdministradorDTO) & {
  senhaProvisoria?: string;
};

async function createUser(payload: CreateUserPayload): Promise<CreateUserResponse> {
  const { role, nome, email, data_nascimento, escola_id, turma_id, turmas_ids } = payload;

  // Criar Professor
  if (role === 'PROFESSOR') {
    const professorPayload: Omit<ProfessorDTO, 'id_usuario' | 'criado_em' | 'atualizado_em'> = {
      nome,
      email,
      perfil: role,
      data_nascimento,
      escola_id,
      turmas_ids: turmas_ids || [],
      ativo: true,
    };
    const response = await api.post<ProfessorDTO>('/api/professores', professorPayload);
    return response.data;
  }

  // Criar Aluno
  if (role === 'ALUNO') {
    const alunoPayload: Omit<AlunoDTO, 'id_usuario' | 'criado_em' | 'atualizado_em'> = {
      nome,
      email,
      perfil: role,
      data_nascimento,
      escola_id,
      turma_id,
      ativo: true,
    };
    const response = await api.post<AlunoDTO>('/api/alunos', alunoPayload);
    return response.data;
  }

  if (role === 'GESTOR_ESCOLA') {
      const gestorPayload: Omit<AdministradorDTO, 'id_usuario' | 'criado_em' | 'atualizado_em'> = {
      nome,
      email,
      perfil: role,
      data_nascimento,
      escola_id,
      ativo: true,
      }
      const response = await api.post<GestorEscolaDTO>('/api/gestores-escola', gestorPayload);
      return response.data;
  }

  // Criar Administrador
  if (role === 'ADMINISTRADOR') {
    const administradorPayload: Omit<AdministradorDTO, 'id_usuario' | 'criado_em' | 'atualizado_em'> = {
      nome,
      email,
      perfil: role,
      data_nascimento,
      escola_id,
      ativo: true,
    };
    const response = await api.post<AdministradorDTO>('/api/administradores', administradorPayload);
    return response.data;
  }

  // Fallback para outros tipos (ESCOLA)
  // Nota: Ajuste conforme endpoints disponíveis no backend
  const genericPayload = {
    nome,
    email,
    perfil: role,
    data_nascimento,
    escola_id,
    ativo: true,
  };
  const response = await api.post('/api/usuarios', genericPayload);
  return response.data;
}

export function useCreateUser() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createUser,
    onSuccess: () => {
      // Invalida as queries para atualizar a lista de usuários
      queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.USUARIOS] });
    },
  });
}

