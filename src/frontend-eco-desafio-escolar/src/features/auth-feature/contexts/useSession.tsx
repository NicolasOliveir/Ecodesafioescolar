import {
  Award,
  LayoutDashboard,
  Library,
  Notebook,
  Trophy,
  UserPlus,
  type LucideIcon,
} from 'lucide-react';
import { createContext, useContext, type ReactNode } from 'react';
import type { Session } from '../interfaces/auth-models.interface';
import { TipoUsuario } from '../interfaces/auth-models.interface';

export type NavLink = {
  to: string;
  label: string;
  icon: LucideIcon;
  prefix?: boolean;
};

const allNavLinks = {
  // Comum
  DASHBOARD: { to: '/', label: 'Dashboard', icon: LayoutDashboard },
  RANKING: { to: '/ranking', label: 'Ranking', icon: Award },
  LIBRARY: { to: '/library', label: 'Biblioteca', icon: Library },

  // Aluno
  ALUNO_QUIZZES: { to: '/quizzes', label: 'Quizzes', icon: Notebook },
  ALUNO_CHALLENGES: { to: '/challenges', label: 'Desafios', icon: Trophy },
  ALUNO_CONQUISTAS: { to: '/conquistas', label: 'Conquistas', icon: Trophy },

  // Professor
  PROF_QUIZZES: {
    to: '/manage/quizzes',
    label: 'Quizzes',
    icon: Notebook,
    prefix: true,
  },

  PROF_CHALLENGES: {
    to: '/manage/challenges',
    label: 'Desafios',
    icon: Trophy,
    prefix: true,
  },

  // Admin/Escola
  ADMIN: {
    to: '/admin',
    label: 'Administração',
    icon: UserPlus,
    prefix: true,
  },
};

interface SessionContextData {
  session: Session;
  avatar: string | undefined;
  checkPermission: (permission: unknown) => boolean;
  logout: () => void;
  generateNavigation: () => NavLink[];
}

interface SessionProviderProps {
  children: ReactNode;
  value: Omit<SessionContextData, 'generateNavigation'>;
}

const SessionContext = createContext<SessionContextData | null>(null);

export function SessionProvider({ children, value }: SessionProviderProps) {
  const generateNavigation = (): NavLink[] => {
    const role = value.session.role as TipoUsuario;

    switch (role) {
      case TipoUsuario.ALUNO:
        return [
          allNavLinks.DASHBOARD,
          allNavLinks.ALUNO_QUIZZES,
          allNavLinks.ALUNO_CHALLENGES,
          allNavLinks.ALUNO_CONQUISTAS,
          allNavLinks.RANKING,
          allNavLinks.LIBRARY,
        ];
      case TipoUsuario.PROFESSOR:
        return [
          allNavLinks.DASHBOARD,
          allNavLinks.PROF_QUIZZES,
          allNavLinks.PROF_CHALLENGES,
          allNavLinks.RANKING,
          allNavLinks.LIBRARY,
        ];
      case TipoUsuario.GESTOR_ESCOLA:
        // Gestor tem acesso similar ao admin, mas limitado à sua escola
        return [allNavLinks.DASHBOARD, allNavLinks.ADMIN];
      case TipoUsuario.ADMINISTRADOR:
        return [allNavLinks.DASHBOARD, allNavLinks.ADMIN];
      default:
        return [allNavLinks.DASHBOARD];
    }
  };

  const contextValue: SessionContextData = {
    ...value,
    generateNavigation,
  };

  return (
    <SessionContext.Provider value={contextValue}>
      {children}
    </SessionContext.Provider>
  );
}

export function useSession() {
  const ctx = useContext(SessionContext);
  if (!ctx) {
    throw new Error('useSession deve ser usado dentro de um <SessionProvider>');
  }
  return ctx;
}
