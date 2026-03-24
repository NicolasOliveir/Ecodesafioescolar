// 3. Definir o tipo DTO (o que vem do backend, agora completo)
type UsuarioDTO = {
    id_usuario: number;
    id_login: number | null; // O backend pode enviar null para usuários antigos
    nome: string;
    email: string;
    perfil: string;
    ativo: boolean;
    data_nascimento: string; // (Instant)
    criado_em: string;       // (Instant)
    atualizado_em: string; // (Instant)
    id_turma: number;
    id_escola: number;
    id_biblioteca_verde: number | null;
    id_quizzes: number[];
    id_conquistas: number[];
    id_desafios: number[];
    senhaProvisoria?: string; // (Só vem no POST, mas definimos aqui)
};