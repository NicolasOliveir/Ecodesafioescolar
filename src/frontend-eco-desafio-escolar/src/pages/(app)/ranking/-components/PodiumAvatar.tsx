import { generateAvatarFallback } from '@/lib/utils';
import { Avatar, AvatarFallback } from '@radix-ui/react-avatar';
import { Badge } from 'lucide-react';

interface PodiumAvatarProps {
  name: string;
  points: number;
  borderColor: string;
  ringColor: string;
  isFirstPlace?: boolean;
}

export function PodiumAvatar({
  name,
  points,
  borderColor,
  ringColor,
  isFirstPlace = false,
}: PodiumAvatarProps) {
  const avatarSize = isFirstPlace ? 'h-20 w-20' : 'h-16 w-16';
  const badgeTop = isFirstPlace ? '-top-4' : '-top-3';

  return (
    <div className="flex flex-col items-center">
      <Avatar
        className={`${avatarSize} border-4 ${borderColor} ring-4 ${ringColor}`}
      >
        <AvatarFallback>{generateAvatarFallback(name) || 'U'}</AvatarFallback>
      </Avatar>

      {/* O "PARALELEPÍPEDO" (BADGE) ATRÁS DO NOME */}
      {/* Esta é a badge de pontos que você queria.
        Ela fica posicionada entre o avatar e a barra.
      */}
      <Badge className={`relative z-20 ${badgeTop} text-base`}>{points}</Badge>

      <span className="text-base font-semibold text-white">{name}</span>
    </div>
  );
}
