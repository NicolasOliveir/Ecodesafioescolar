export interface ProfessorDTO {
  id_usuario?: number;
  nome: string;
  email: string;
  perfil: string;
  ativo?: boolean;
  data_nascimento: string;
  criado_em?: string;
  atualizado_em?: string;
  escola_id: number;
  turmas_ids?: number[];
  senhaProvisoria?: string; // Retornado apenas no POST
}

