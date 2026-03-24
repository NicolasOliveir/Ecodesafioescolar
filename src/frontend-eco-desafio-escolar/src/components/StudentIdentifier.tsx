import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Card, CardContent } from '@/components/ui/card';
import { generateAvatarFallback } from '@/lib/utils';

// 1. Props que o componente recebe
interface StudentIdentifierProps {
  name: string;
  email: string;
  avatarUrl?: string;
  // Você pode adicionar mais infos aqui, como a turma
  className?: string;
}

export function StudentIdentifier({
  name,
  email,
  avatarUrl,
  className,
}: StudentIdentifierProps) {
  return (
    <Card className={className}>
      <CardContent className="relative flex flex-col">
        <p className="text-muted-foreground mb-4 text-sm">
          Revisando resultados de:
        </p>
        <div className="itens-center flex flex-1 gap-2">
          <Avatar className="h-12 w-12">
            <AvatarImage src={avatarUrl} alt={name} />
            <AvatarFallback>
              {generateAvatarFallback(name) || 'U'}
            </AvatarFallback>
          </Avatar>
          <div className="flex flex-col">
            <p className="text-lg font-semibold">{name}</p>
            <p className="text-muted-foreground">{email}</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
