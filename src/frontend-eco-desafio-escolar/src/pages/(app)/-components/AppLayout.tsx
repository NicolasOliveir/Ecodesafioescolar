import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { LogoEco } from '@/components/ui/LogoEco';
import { Separator } from '@/components/ui/separator';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import { useSession } from '@/features/auth-feature/contexts/useSession';
import { useGetConquistaStats } from '@/features/conquistas-feature/hooks/use-get-conquistas';
import { generateAvatarFallback } from '@/lib/utils';
import { Link } from '@tanstack/react-router';
import { LogOut, Menu, Trophy, User } from 'lucide-react';

interface AppLayoutProps {
  children?: React.ReactNode;
}

export function AppLayout({ children }: AppLayoutProps) {
  const { session, avatar, logout, generateNavigation } = useSession();
  const { data: conquistaStats } = useGetConquistaStats(session.id);

  const filteredNavLinks = generateNavigation();

  return (
    <div className="bg-muted/40 flex min-h-screen w-full flex-col items-center">
      <div className="bg-background sticky top-0 z-40 flex h-16 w-full justify-center border-b">
        <header className="flex w-full max-w-[1330px] items-center justify-between gap-4 px-4 md:px-6">
          <nav className="hidden items-center gap-6 text-lg font-medium md:flex md:flex-row md:gap-5 md:text-sm lg:gap-6">
            {/* Logo Principal */}
            <Link to="/">
              <LogoEco className="h-8 w-8 min-w-8" />
              <span className="sr-only">Eco Desafio Escolar</span>
            </Link>
            {/* Itens de Navegação para Desktop */}
            {filteredNavLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                // Lógica de prefixo para a classe ativa
                activeOptions={{ exact: !link.prefix }}
                className="text-muted-foreground hover:text-primary [&.active]:text-primary flex items-center gap-3 rounded-lg px-3 py-2 transition-all"
              >
                <link.icon className="h-5 w-5" />
                {link.label}
              </Link>
            ))}
          </nav>
          {/* Menu Sheet (mobile) */}
          <Sheet>
            <SheetTrigger asChild>
              <Button
                variant="outline"
                size="icon"
                className="shrink-0 md:hidden"
              >
                <Menu className="h-5 w-5 min-w-5" />
                <span className="sr-only">Abrir menu de navegação</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="left">
              <SheetHeader>
                <SheetTitle className="text-primary flex items-center gap-2">
                  <LogoEco className="h-5 w-5 min-w-5" />
                  Eco Desafio Escolar
                </SheetTitle>
              </SheetHeader>
              <nav className="flex-1 space-y-2">
                {filteredNavLinks.map((link) => (
                  <Link
                    key={link.to}
                    to={link.to}
                    // Lógica de prefixo para a classe ativa
                    activeOptions={{ exact: !link.prefix }}
                    className="text-muted-foreground hover:text-primary [&.active]:bg-muted [&.active]:text-primary flex items-center gap-3 rounded-lg px-3 py-2 transition-all"
                  >
                    <link.icon className="h-5 w-5" />
                    {link.label}
                  </Link>
                ))}
              </nav>
            </SheetContent>
          </Sheet>
          <div className="flex items-center gap-4">
            <div className="hidden items-center gap-2 md:flex">
              <Trophy className="h-5 w-5 text-yellow-500" />
              <span className="font-semibold">{session.pontos} pts</span>
            </div>
            {conquistaStats && (
              <Badge variant="secondary" className="hidden md:flex">
                🏆 {conquistaStats.desbloqueadas}/{conquistaStats.total}
              </Badge>
            )}
            <Separator orientation="vertical" className="hidden h-8 md:block" />
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="ghost"
                  className="relative h-10 w-10 rounded-full"
                >
                  <Avatar className="h-10 w-10 min-w-10">
                    <AvatarImage src={avatar} alt={session.nome} />
                    <AvatarFallback>
                      {generateAvatarFallback(session.nome) || 'U'}
                    </AvatarFallback>
                  </Avatar>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-56" align="end" forceMount>
                <DropdownMenuLabel className="font-normal">
                  <div className="flex flex-col space-y-1">
                    <p className="text-sm leading-none font-medium">
                      {session.nome}
                    </p>
                    <p className="text-muted-foreground text-xs leading-none">
                      {session.email}
                    </p>
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild>
                  <Link to="/profile">
                    <User className="mr-2 h-4 w-4" />
                    <span>Meu Perfil</span>
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem
                  onClick={logout}
                  className="text-destructive focus:bg-destructive/10 focus:text-destructive"
                >
                  <LogOut className="mr-2 h-4 w-4" />
                  <span>Sair</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </header>
      </div>
      <main className="flex w-full max-w-[1330px] flex-col px-4 md:px-8">
        {children}
      </main>
    </div>
  );
}
