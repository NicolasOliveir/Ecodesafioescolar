import { cn } from '@/lib/utils';
import { Lock } from 'lucide-react';
import { Card, CardContent } from './card';
import { Badge } from './badge';
import type { Conquista, ConquistaDesbloqueada, Raridade } from '@/features/conquistas-feature/interfaces/conquista.models.interface';

interface ConquistaBadgeProps {
  conquista: Conquista | ConquistaDesbloqueada;
  desbloqueada: boolean;
  onClick?: () => void;
}

/**
 * Mapeamento de cores por raridade
 */
const RARIDADE_COLORS: Record<Raridade, string> = {
  BRONZE: 'from-amber-700 to-amber-900',
  PRATA: 'from-gray-400 to-gray-600',
  OURO: 'from-yellow-400 to-yellow-600',
  PLATINA: 'from-blue-400 to-blue-600',
  DIAMANTE: 'from-purple-400 to-purple-600',
};

/**
 * Componente para exibir uma conquista como badge
 * Similar ao RankBadge existente, mas para conquistas
 */
export function ConquistaBadge({
  conquista,
  desbloqueada,
  onClick
}: ConquistaBadgeProps) {
  const conquistaDesbloqueada = conquista as ConquistaDesbloqueada;

  return (
    <Card
      className={cn(
        'relative cursor-pointer transition-all hover:scale-105',
        desbloqueada
          ? `bg-gradient-to-br ${RARIDADE_COLORS[conquista.raridade]} border-2`
          : 'bg-muted/50 opacity-60 grayscale'
      )}
      onClick={onClick}
    >
      <CardContent className="p-4 text-center">
        {/* Ícone da Conquista */}
        <div className="relative mx-auto mb-3 h-20 w-20">
          <img
            src={conquista.icone}
            alt={conquista.nome}
            className={cn(
              'h-full w-full object-contain',
              !desbloqueada && 'opacity-40'
            )}
          />
          {/* Cadeado para conquistas bloqueadas */}
          {!desbloqueada && (
            <div className="absolute inset-0 flex items-center justify-center">
              <Lock className="h-8 w-8 text-muted-foreground" />
            </div>
          )}
        </div>

        {/* Nome */}
        <h3
          className={cn(
            'text-sm font-bold',
            desbloqueada ? 'text-white' : 'text-muted-foreground'
          )}
        >
          {conquista.nome}
        </h3>

        {/* Descrição */}
        <p
          className={cn(
            'mt-1 text-xs',
            desbloqueada ? 'text-white/90' : 'text-muted-foreground/70'
          )}
        >
          {conquista.descricao}
        </p>

        {/* Badge de Raridade */}
        <Badge
          variant={desbloqueada ? 'default' : 'outline'}
          className="mt-2"
        >
          {conquista.raridade}
        </Badge>

        {/* Data de Desbloqueio */}
        {desbloqueada && conquistaDesbloqueada.desbloqueadaEm && (
          <p className="mt-2 text-xs text-white/80">
            {new Date(conquistaDesbloqueada.desbloqueadaEm).toLocaleDateString('pt-BR')}
          </p>
        )}

        {/* Indicador "Nova" para conquistas não visualizadas */}
        {desbloqueada && !conquistaDesbloqueada.visualizada && (
          <Badge
            variant="destructive"
            className="absolute right-2 top-2 animate-pulse"
          >
            Nova!
          </Badge>
        )}
      </CardContent>
    </Card>
  );
}

