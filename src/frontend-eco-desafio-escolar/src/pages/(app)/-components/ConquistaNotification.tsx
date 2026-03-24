import { useEffect } from 'react';
import { useSession } from '@/features/auth-feature/contexts/useSession';
import {
  useGetConquistasNaoVisualizadas,
  useMarcarConquistaVisualizada
} from '@/features/conquistas-feature/hooks/use-get-conquistas';
import { toast } from 'sonner';
import { Trophy } from 'lucide-react';
import { useNavigate } from '@tanstack/react-router';

/**
 * Componente que verifica e exibe notificações de novas conquistas
 * Deve ser montado no layout principal (AppLayout)
 */
export function ConquistaNotification() {
  const { session } = useSession();
  const navigate = useNavigate();
  const { data: conquistasNaoVisualizadas } = useGetConquistasNaoVisualizadas(session.id);
  const marcarVisualizada = useMarcarConquistaVisualizada();

  useEffect(() => {
    if (!conquistasNaoVisualizadas || conquistasNaoVisualizadas.length === 0) {
      return;
    }

    // Mostrar toast para cada conquista não visualizada
    conquistasNaoVisualizadas.forEach((conquista) => {
      toast.success('🏆 Nova Conquista Desbloqueada!', {
        description: `${conquista.nome} - ${conquista.descricao}`,
        duration: 5000,
        icon: <Trophy className="h-5 w-5 text-yellow-500" />,
        action: {
          label: 'Ver Conquistas',
          onClick: () => {
            marcarVisualizada.mutate(conquista.id);
            navigate({ to: '/conquistas' });
          },
        },
      });
    });
  }, [conquistasNaoVisualizadas, marcarVisualizada, navigate]);

  return null; // Componente não renderiza nada visualmente
}

