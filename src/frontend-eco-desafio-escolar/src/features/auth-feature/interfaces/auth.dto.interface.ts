export interface SignInRequest {
  email: string;
  password: string;
}

interface SessionData {
  id: number;
  nome: string;
  email: string;
  role: 'ADMINISTRADOR' | 'GESTOR_ESCOLA' | 'ALUNO' | 'PROFESSOR';
  points?: number;
  turma: number[];
  escola_id?: number; // ID da escola para GESTOR_ESCOLA, PROFESSOR e ALUNO
}

export interface SignInResponse {
  data: {
    token: string;
    session: SessionData;
  };
}

export interface GetSessionResponse {
  data: {
    session: SessionData;
  };
}

export interface SignInResponse {
  id_login: number;
  email: string;
  role: 'ADMINISTRADOR' | 'GESTOR_ESCOLA' | 'ALUNO' | 'PROFESSOR';
}

export type UsuarioBaseDTO = {
  id_usuario: number;
  nome: string;
  email: string;
  perfil: string;
  data_nascimento: string;
  escola_id: number | null;
};

export type AlunoDTO = UsuarioBaseDTO & {
  pontosTotais: number;
  turma_id: number;
  biblioteca_verde_id: number | null;
  senhaProvisoria?: string;
  escola_id: number;
};

export type ProfessorDTO = UsuarioBaseDTO & {
  turmas_ids: number[];
  escola_id: number;
};

export type AdministradorDTO = UsuarioBaseDTO & {
  biblioteca_verde_id: number | null;
  senhaProvisoria?: string;
};

export type GestorEscolaDTO = UsuarioBaseDTO & {
  escola_id: number; // Obrigatório para gestor
  escola_nome?: string;
  senhaProvisoria?: string;
};

export type ApiUserResponse = AlunoDTO | ProfessorDTO | AdministradorDTO | GestorEscolaDTO;
