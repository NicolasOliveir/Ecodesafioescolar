export interface AlunoDTO {
  id_usuario?: number;
  nome: string;
  email: string;
  perfil: string;
  ativo?: boolean;
  data_nascimento: string;
  pontosTotais?: number;
  criado_em?: string;
  atualizado_em?: string;
  turma_id?: number;
  escola_id: number;
  biblioteca_verde_id?: number;
  senhaProvisoria?: string; // Retornado apenas no POST
}

