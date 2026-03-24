export enum TipoUsuario {
  ADMINISTRADOR = 'ADMINISTRADOR',
  GESTOR_ESCOLA = 'GESTOR_ESCOLA',
  ALUNO = 'ALUNO',
  PROFESSOR = 'PROFESSOR',
}

export interface Session {
  id: number;
  nome: string;
  email: string;
  role: TipoUsuario;
  pontos?: number | null; // Backend retorna "pontos" (não "points")
  turmas?: number[]; // Backend retorna "turmas" (array de IDs)
  escola_id?: number; // ID da escola para GESTOR_ESCOLA, PROFESSOR e ALUNO
}
