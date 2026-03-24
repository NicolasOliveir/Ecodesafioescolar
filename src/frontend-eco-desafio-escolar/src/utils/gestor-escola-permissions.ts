import { TipoUsuario, type Session } from '@/features/auth-feature/interfaces/auth-models.interface';

/**
 * Utilitários para verificar permissões do Gestor de Escola
 */

/**
 * Verifica se o usuário é um gestor de escola
 */
export function isGestorEscola(session: Session): boolean {
  return session.role === TipoUsuario.GESTOR_ESCOLA;
}

/**
 * Verifica se o usuário é administrador
 */
export function isAdministrador(session: Session): boolean {
  return session.role === TipoUsuario.ADMINISTRADOR;
}

/**
 * Verifica se o usuário tem permissões administrativas (Admin ou Gestor)
 */
export function hasAdminPermissions(session: Session): boolean {
  return isAdministrador(session) || isGestorEscola(session);
}

/**
 * Verifica se o gestor tem acesso a uma determinada escola
 * @param session Sessão do usuário
 * @param escolaId ID da escola a verificar
 * @returns true se for admin (acesso total) ou se for gestor da escola especificada
 */
export function canAccessEscola(session: Session, escolaId: number): boolean {
  // Administrador tem acesso a todas as escolas
  if (isAdministrador(session)) {
    return true;
  }

  // Gestor só tem acesso à sua própria escola
  if (isGestorEscola(session)) {
    return session.escola_id === escolaId;
  }

  return false;
}

/**
 * Verifica se o usuário pode editar turmas
 * @param session Sessão do usuário
 * @param turmaEscolaId ID da escola da turma (opcional)
 * @returns true se tiver permissão
 */
export function canEditTurma(session: Session, turmaEscolaId?: number): boolean {
  // Administrador pode editar qualquer turma
  if (isAdministrador(session)) {
    return true;
  }

  // Gestor só pode editar turmas da sua escola
  if (isGestorEscola(session) && turmaEscolaId !== undefined) {
    return session.escola_id === turmaEscolaId;
  }

  return false;
}

/**
 * Verifica se o usuário pode criar/editar escolas
 * Apenas administradores podem gerenciar escolas
 */
export function canManageEscolas(session: Session): boolean {
  return isAdministrador(session);
}

/**
 * Verifica se o usuário pode criar/editar usuários (alunos, professores)
 * @param session Sessão do usuário
 * @param usuarioEscolaId ID da escola do usuário (opcional)
 * @returns true se tiver permissão
 */
export function canManageUsuarios(session: Session, usuarioEscolaId?: number): boolean {
  // Administrador pode gerenciar qualquer usuário
  if (isAdministrador(session)) {
    return true;
  }

  // Gestor só pode gerenciar usuários da sua escola
  if (isGestorEscola(session) && usuarioEscolaId !== undefined) {
    return session.escola_id === usuarioEscolaId;
  }

  return false;
}

/**
 * Verifica se o usuário pode criar/editar gestores de escola
 * Apenas administradores podem gerenciar gestores
 */
export function canManageGestores(session: Session): boolean {
  return isAdministrador(session);
}

/**
 * Filtra uma lista de escolas baseado nas permissões do usuário
 * @param session Sessão do usuário
 * @param escolas Lista de escolas
 * @returns Lista filtrada de escolas
 */
export function filterEscolasByPermission<T extends { codigo_escola?: number; id?: number }>(
  session: Session,
  escolas: T[]
): T[] {
  // Administrador vê todas as escolas
  if (isAdministrador(session)) {
    return escolas;
  }

  // Gestor vê apenas sua escola
  if (isGestorEscola(session) && session.escola_id) {
    return escolas.filter(
      (escola) =>
        escola.codigo_escola === session.escola_id ||
        escola.id === session.escola_id
    );
  }

  return [];
}

/**
 * Filtra uma lista de turmas baseado nas permissões do usuário
 * @param session Sessão do usuário
 * @param turmas Lista de turmas
 * @returns Lista filtrada de turmas
 */
export function filterTurmasByPermission<T extends { id_Escola?: number; escola_id?: number }>(
  session: Session,
  turmas: T[]
): T[] {
  // Administrador vê todas as turmas
  if (isAdministrador(session)) {
    return turmas;
  }

  // Gestor vê apenas turmas da sua escola
  if (isGestorEscola(session) && session.escola_id) {
    return turmas.filter(
      (turma) =>
        turma.id_Escola === session.escola_id ||
        turma.escola_id === session.escola_id
    );
  }

  return [];
}

/**
 * Filtra uma lista de usuários baseado nas permissões do usuário logado
 * @param session Sessão do usuário
 * @param usuarios Lista de usuários
 * @returns Lista filtrada de usuários
 */
export function filterUsuariosByPermission<T extends { escola_id?: number | null }>(
  session: Session,
  usuarios: T[]
): T[] {
  // Administrador vê todos os usuários
  if (isAdministrador(session)) {
    return usuarios;
  }

  // Gestor vê apenas usuários da sua escola
  if (isGestorEscola(session) && session.escola_id) {
    return usuarios.filter((usuario) => usuario.escola_id === session.escola_id);
  }

  return [];
}

/**
 * Retorna o ID da escola que o usuário deve usar por padrão ao criar recursos
 * @param session Sessão do usuário
 * @returns ID da escola ou null se for administrador (pode escolher)
 */
export function getDefaultEscolaId(session: Session): number | null {
  // Gestor usa sempre sua própria escola
  if (isGestorEscola(session) && session.escola_id) {
    return session.escola_id;
  }

  // Administrador não tem escola padrão (pode escolher qualquer uma)
  return null;
}

/**
 * Determina se o campo de escola deve ser desabilitado em formulários
 * @param session Sessão do usuário
 * @returns true se o campo deve ser desabilitado (gestor não pode trocar escola)
 */
export function shouldDisableEscolaField(session: Session): boolean {
  return isGestorEscola(session);
}

