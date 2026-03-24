export interface AdministradorDTO {
  id_usuario?: number;
  nome: string;
  email: string;
  perfil: string;
  ativo?: boolean;
  data_nascimento: string;
  criado_em?: string;
  atualizado_em?: string;
  escola_id: number;
  biblioteca_verde_id?: number;
  senhaProvisoria?: string; // Retornado apenas no POST
}

