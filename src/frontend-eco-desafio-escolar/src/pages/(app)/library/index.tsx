import { useMemo, useState } from 'react';
import { createFileRoute, Link } from '@tanstack/react-router';
import { useQuery } from '@tanstack/react-query';

import { PageLoader } from '@/components/ui/PageLoader';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

// Icons
import { PlusCircle, Search } from 'lucide-react';
import { ContentCard, type LibraryContent } from './-components/ContentCard';
import { useSession } from '@/features/auth-feature/contexts/useSession';

// Importe sua instância 'api' do axios (ajuste o caminho se necessário)
import { api } from '@/services/api';
import { TipoUsuario } from '@/features/auth-feature/interfaces/auth-models.interface';

// --- INÍCIO DA MODIFICAÇÃO (MAPEAMENTO DE ID SEGURO) ---
const fetchLibraryApi = async (): Promise<{
  content: LibraryContent[];
  tags: string[];
}> => {
  console.log('Buscando conteúdo real da API /biblioteca_Verde ...');
  const response = await api.get('/biblioteca_Verde');
  const data: any[] = response.data;

  const content: LibraryContent[] = data
    .map((item) => {
        const id = item.idBibliotecaVerde || item.id_biblioteca_verde || item.id;

    if (!id) {
        console.warn('Item da biblioteca recebido sem um ID válido:', item);
        return null;
      }

      // Lógica das tags (já está correta)
      const tagsArray: string[] =
        typeof item.tags === 'string' && item.tags.length > 0
          ? item.tags
              .split(',')
              .map((tag: string) => tag.trim())
              .filter(Boolean)
          : [];

      return {
        id: String(id),
        title: item.titulo,
        description: item.descricao,
        type: item.tipo_conteudo,
        url: item.url_conteudo,
        tags: tagsArray,
      };
    })
    // Remove todos os itens marcados como 'null' (que não tinham ID)
    .filter(Boolean) as LibraryContent[];

  // 2. Extrair tags únicas (agora 100% seguro)
  const allTags = content.flatMap((item) => item.tags);
  const uniqueTags = [...new Set(allTags)].filter(Boolean);

  return { content, tags: uniqueTags };
};

export const Route = createFileRoute('/(app)/library/')({
  component: LibraryPage,
});

function LibraryPage() {
  const { session } = useSession();
  const isProfessor = session.role === TipoUsuario.PROFESSOR;

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedTag, setSelectedTag] = useState('todos');

  const { data, isLoading } = useQuery({
    queryKey: ['library'],
    queryFn: fetchLibraryApi,
  });

  const filteredContent = useMemo(() => {
    if (!data?.content) return [];
    console.log('Filtros aplicados:', { searchTerm, selectedTag , data});
    return data.content
      .filter((item) =>
        selectedTag === 'todos' ? true : item.tags.includes(selectedTag),
      )
      .filter((item) =>
        item.title.toLowerCase().includes(searchTerm.toLowerCase()),
      );
  }, [data, searchTerm, selectedTag]);

  if (isLoading) {
    return <PageLoader />;
  }

  // --- O JSX ABAIXO ESTÁ 100% INTACTO ---
  return (
    <div className="container mx-auto max-w-7xl py-8">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">Biblioteca Verde</h1>
          <p className="text-muted-foreground">
            Explore artigos, vídeos e guias sobre sustentabilidade.
          </p>
        </div>

        {/* Botão de Ação (Apenas para Professor) */}
        {isProfessor && (
          <Button asChild>
            <Link to="/manage/library/create">
              <PlusCircle className="mr-2 h-4 w-4" />
              Adicionar Conteúdo
            </Link>
          </Button>
        )}
      </div>

      {/* Barra de Filtros */}
      <div className="bg-muted/50 mb-8 flex flex-col gap-2 rounded-lg p-4 md:flex-row">
        <div className="relative flex-1">
          <Search className="text-muted-foreground absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2" />
          <Input
            placeholder="Buscar por título..."
            className="pl-10"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <Select value={selectedTag} onValueChange={setSelectedTag}>
          <SelectTrigger className="w-full md:w-[200px]">
            <SelectValue placeholder="Filtrar por tema" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="todos">Todos os Temas</SelectItem>
            {data?.tags.map((tag) => (
              <SelectItem key={tag} value={tag}>
                {tag}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Grade de Conteúdo */}
      {filteredContent.length > 0 ? (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredContent.map((content) => (
            <ContentCard
              key={content.id}
              // 'content.id' agora está garantido que não é "undefined"
              content={content}
              isProfessor={isProfessor}
            />
          ))}
        </div>
      ) : (
        <p className="text-muted-foreground text-center">
          Nenhum conteúdo encontrado para os filtros selecionados.
        </p>
      )}
    </div>
  );
}
