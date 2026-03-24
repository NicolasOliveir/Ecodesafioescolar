export interface ClassDTO {
  id_turma: number;
  nome: string;
  ano?: string;
  turno?: string;
  escola_id?: number;
  professor_id?: number;
  ativo?: boolean;
  criado_em?: string;
  atualizado_em?: string;
}
export interface School {
  id: string;
  name: string;
  cnpj?: string;
  address?: string;
  phone?: string;
  email?: string;
  active?: boolean;
}

