import {TipoUsuario} from '@/features/auth-feature/interfaces/auth-models.interface';

const permissionMap: Record<string, TipoUsuario[]> = {
  '^/$': [TipoUsuario.ALUNO, TipoUsuario.PROFESSOR, TipoUsuario.ADMINISTRADOR, TipoUsuario.GESTOR_ESCOLA],
  // --- Rotas de Aluno ---
  '^/quizzes$': [TipoUsuario.ALUNO, TipoUsuario.PROFESSOR],
  '^/quizzes/.*$': [TipoUsuario.ALUNO], // Ex: /quizzes/q1
  '^/challenges$': [TipoUsuario.ALUNO, TipoUsuario.PROFESSOR],
  '^/ranking$': [TipoUsuario.ALUNO, TipoUsuario.PROFESSOR],
  '^/library$': [TipoUsuario.ALUNO, TipoUsuario.PROFESSOR],
  '^/profile$': [
    TipoUsuario.ALUNO,
    TipoUsuario.PROFESSOR,
    TipoUsuario.ADMINISTRADOR,
    TipoUsuario.GESTOR_ESCOLA,
  ],
    '^/conquistas': [TipoUsuario.ALUNO, TipoUsuario.PROFESSOR, TipoUsuario.ADMINISTRADOR, TipoUsuario.GESTOR_ESCOLA],
    '^/conquistas/$': [TipoUsuario.ALUNO, TipoUsuario.PROFESSOR, TipoUsuario.ADMINISTRADOR, TipoUsuario.GESTOR_ESCOLA],

  // --- Rotas de Professor (Gerenciamento) ---
  '^/manage/quizzes$': [TipoUsuario.PROFESSOR],
  '^/manage/quizzes/create$': [TipoUsuario.PROFESSOR],
  '^/manage/quizzes/[0-9]+/edit$': [TipoUsuario.PROFESSOR],
  '^/manage/quizzes/[0-9]+/results$': [TipoUsuario.PROFESSOR],
  '^/manage/quizzes/[0-9]+/results/[0-9]+$': [TipoUsuario.PROFESSOR],
  '^/manage/challenges$': [TipoUsuario.PROFESSOR],
  '^/manage/challenges/create$': [TipoUsuario.PROFESSOR],
  '^/manage/challenges/edit/[0-9]+$': [TipoUsuario.PROFESSOR], // /manage/challenges/edit/1
  '^/manage/challenges/validate/[0-9]+$': [TipoUsuario.PROFESSOR], // /manage/challenges/validate/1
  '^/manage/library/create$': [TipoUsuario.PROFESSOR],
  '^/manage/library/[0-9]+/edit$': [TipoUsuario.PROFESSOR],

  // --- Rotas de Admin/Escola (Administração) ---
  // (Presumindo que /users, /classes, /schools estão sob um grupo /admin)
  '^/admin$': [TipoUsuario.ADMINISTRADOR, TipoUsuario.GESTOR_ESCOLA],
  '^/admin/users/create$': [TipoUsuario.ADMINISTRADOR, TipoUsuario.GESTOR_ESCOLA],
  '^/admin/users/edit/[^/]+$': [TipoUsuario.ADMINISTRADOR, TipoUsuario.GESTOR_ESCOLA],
  '^/admin/classes/create$': [TipoUsuario.ADMINISTRADOR, TipoUsuario.GESTOR_ESCOLA],
  '^/admin/classes/edit/[^/]+$': [TipoUsuario.ADMINISTRADOR, TipoUsuario.GESTOR_ESCOLA],
  '^/admin/schools/create$': [TipoUsuario.ADMINISTRADOR], // Só admin cria escola
  '^/admin/schools/edit/[^/]+$': [TipoUsuario.ADMINISTRADOR], // Só admin edita escola
};

export function checkRoutePermission(role: TipoUsuario, path: string): boolean {
  const normalizedPath =
    path.endsWith('/') && path.length > 1 ? path.slice(0, -1) : path;

  const matchingRule = Object.keys(permissionMap).find((regexPattern) => {
    const regex = new RegExp(regexPattern);
    return regex.test(normalizedPath);
  });

  if (!matchingRule) {
    console.warn(
      `Nenhuma regra de permissão encontrada para a rota: ${normalizedPath}`,
    );
    return false; // Nega por padrão
  }

  // Verifica se o role está na lista de permissões da regra
  return permissionMap[matchingRule]?.includes(role) || false;
}
