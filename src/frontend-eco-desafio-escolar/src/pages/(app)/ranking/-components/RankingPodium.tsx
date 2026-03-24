import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import type { RankingEntry } from '@/features/ranking-feature/interfaces/ranking.models.interface';

import rankingDesktop from '@/assets/ranking-bg-desktop.png';
import { RankBadge } from '@/components/ui/RankBadge';
import { generateAvatarFallback } from '@/lib/utils';

export interface Top3Entry extends RankingEntry {
  rank: 1 | 2 | 3;
}

interface PodiumProps {
  top3: Top3Entry[];
}

// bg-auto
// background-size: auto;
// bg-cover
// background-size: cover;
// bg-contain
// background-size: contain;
// bg-size-(<custom-property>)
// background-size: var(<custom-property>);
// bg-size-[<value>]

export function PodiumDisplay({ top3 }: PodiumProps) {
  const first = top3[0];
  const second = top3[1];
  const third = top3[2];

  return (
    <div
      className="relative overflow-hidden rounded-t-lg bg-cover bg-center"
      style={{
        backgroundImage: `url(${rankingDesktop})`, // Caminho para sua imagem
        minHeight: '360px', // Altura mínima para mostrar a imagem
      }}
    >
      <div className="absolute inset-0 rounded-t-lg bg-black/30" />
      {/* Posição 2 (Esquerda) */}
      {second && (
        <div className="absolute top-[40%] left-[20%] flex -translate-x-1/2 flex-col items-center sm:left-[30%]">
          <div>
            <Avatar className="h-16 w-16 ring-6 ring-slate-200/60 md:h-20 md:w-20">
              {/* <AvatarImage src={second.avatarUrl} alt={second.name} /> */}
              <AvatarFallback>
                {generateAvatarFallback(second.name) || 'U'}
              </AvatarFallback>
            </Avatar>
          </div>
          <Badge className="relative -top-3 z-10 border-none text-base font-bold md:-top-4">
            {second.points}
          </Badge>
          <span className="flex items-center gap-0.5 rounded bg-slate-200/40 px-1 py-0.5 text-sm font-semibold text-white md:text-base">
            <RankBadge className="h-6 w-6" rankNumber={2} />
            {second.name}
          </span>
        </div>
      )}

      {/* Posição 1 (Centro) */}
      {first && (
        <div className="absolute top-[30%] left-1/2 flex w-full -translate-x-1/2 flex-col items-center">
          <Avatar className="h-20 w-20 ring-6 ring-yellow-300/60 md:h-24 md:w-24">
            {/* <AvatarImage src={first.avatarUrl} alt={first.name} /> */}
            <AvatarFallback>
              {generateAvatarFallback(first.name) || 'U'}
            </AvatarFallback>
          </Avatar>
          <Badge className="relative -top-4 z-10 border-none text-base font-bold md:-top-5 md:text-lg">
            {first.points}
          </Badge>
          <span className="flex items-center gap-0.5 rounded bg-yellow-300/40 px-1 py-0.5 text-base font-semibold text-white md:text-lg">
            <RankBadge className="h-6 w-6" rankNumber={1} />
            {first.name}
          </span>
        </div>
      )}

      {/* Posição 3 (Direita) */}
      {third && (
        <div className="absolute top-[50%] left-[80%] flex w-full -translate-x-1/2 flex-col items-center sm:left-[70%]">
          <Avatar className="h-16 w-16 ring-6 ring-orange-300/60 md:h-20 md:w-20">
            {/* <AvatarImage src={third.avatarUrl} alt={third.name} /> */}
            <AvatarFallback>
              {generateAvatarFallback(third.name) || 'U'}
            </AvatarFallback>
          </Avatar>
          <Badge className="relative -top-3 z-10 border-none text-base font-bold md:-top-4">
            {third.points}
          </Badge>
          <span className="flex items-center gap-0.5 rounded bg-orange-300/40 px-1 py-0.5 text-sm font-semibold text-white md:text-base">
            <RankBadge className="h-6 w-6" rankNumber={3} />
            {third.name}
          </span>
        </div>
      )}
    </div>
  );
}
