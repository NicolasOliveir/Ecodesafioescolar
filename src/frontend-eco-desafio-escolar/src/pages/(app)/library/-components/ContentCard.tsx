// 1. Importar 'Link' do TanStack Router
import { Link } from '@tanstack/react-router'

// shadcn/ui components
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'

// Icons
import { cn } from '@/lib/utils'
import { FileText, Link as LinkIcon, MoreVertical, Pencil, Trash, Video } from 'lucide-react' 

// --- INÍCIO DAS MODIFICAÇÕES (IMPORTS) ---
// 2. Importar hooks do React Query, a API e o Toast
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { api } from '@/services/api' // Ajuste o caminho se necessário
import { toast } from 'sonner'
// --- FIM DAS MODIFICAÇÕES (IMPORTS) ---


// Tipo de dado (sem alteração)
export type LibraryContent = {
  id: string
  title: string
  description: string
  type: 'VIDEO' | 'ARTICLE' | 'PDF'
  url: string 
  tags: string[] 
}

// Props (sem alteração)
interface ContentCardProps {
  content: LibraryContent
  isProfessor: boolean
}

// Mapeamento de tipo (sem alteração)
const contentTypeMap = {
  VIDEO: { icon: Video, text: 'Vídeo', color: 'bg-red-500' },
  ARTICLE: { icon: LinkIcon, text: 'Artigo Online', color: 'bg-blue-500' },
  PDF: { icon: FileText, text: 'Documento PDF', color: 'bg-green-600' },
}

export function ContentCard({ content, isProfessor }: ContentCardProps) {
  const typeInfo = contentTypeMap[content.type] || contentTypeMap.ARTICLE

  // --- INÍCIO DAS MODIFICAÇÕES (LÓGICA DE DELETE) ---
  
  // 3. Hook para invalidar o cache da lista
  const queryClient = useQueryClient()

  // 4. Função da API de exclusão
  const deleteLibraryContentApi = async (id: string) => {
    console.log(`Enviando (DELETE) para /Biblioteca_Verde/${id}`);
    const response = await api.delete(`/Biblioteca_Verde/${id}`);
    return response.data;
  }

  // 5. Hook de Mutação para exclusão
  const deleteMutation = useMutation({
    mutationFn: deleteLibraryContentApi,
    onSuccess: () => {
      toast.success('Conteúdo excluído com sucesso!');
      // 6. Invalidar a query 'library' para atualizar a lista na página principal
      queryClient.invalidateQueries({ queryKey: ['library'] });
    },
    onError: (error) => {
      console.error('Erro ao excluir:', error);
      toast.error('Falha ao excluir o conteúdo', {
        description: (error as Error).message,
      });
    }
  });
  // --- FIM DAS MODIFICAÇÕES (LÓGICA DE DELETE) ---

  return (
    <Card className="flex flex-col">
      <CardHeader>
        <div className="flex items-start justify-between">
          <Badge className={cn('w-fit', typeInfo.color)}>
            <typeInfo.icon className="mr-1.5 h-3 w-3" />
            {typeInfo.text}
          </Badge>
          
          {/* Menu de Ações (Apenas para Professor) */}
          {isProfessor && (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="h-6 w-6">
                  <MoreVertical className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                
                {/* Link de Edição (sem alteração) */}
                <DropdownMenuItem asChild>
                  <Link 
                    to="/manage/library/edit/$contentId" 
                    params={{ contentId: content.id }}
                  >
                    <Pencil className="mr-2 h-4 w-4" />
                    Editar
                  </Link>
                </DropdownMenuItem>
                
                {/* --- INÍCIO DAS MODIFICAÇÕES (ITEM DE EXCLUSÃO) --- */}
                <DropdownMenuItem
                  className="text-destructive focus:text-destructive"
                  // 7. Adiciona o handler onSelect para disparar a mutação
                  onSelect={(e) => {
                    // Previne o comportamento padrão do dropdown
                    e.preventDefault(); 
                    
                    deleteMutation.mutate(content.id);
                  }}
                  // 8. Desabilita o botão durante a exclusão
                  disabled={deleteMutation.isPending}
                >
                  <Trash className="mr-2 h-4 w-4" />
                  {/* 9. Muda o texto durante a exclusão */}
                  {deleteMutation.isPending ? 'Excluindo...' : 'Excluir'}
                </DropdownMenuItem>
                {/* --- FIM DAS MODIFICAÇÕES (ITEM DE EXCLUSÃO) --- */}

              </DropdownMenuContent>
            </DropdownMenu>
          )}
        </div>
        <CardTitle className="pt-2">{content.title}</CardTitle>
        <CardDescription className="line-clamp-3">{content.description}</CardDescription>
      </CardHeader>
      <CardContent className="grow">
        <div className="flex flex-wrap gap-1.5">
          {content.tags.map((tag) => (
            <Badge key={tag} variant="secondary">
              {tag}
            </Badge>
          ))}
        </div>
      </CardContent>
   <CardFooter>
        <Button asChild className="w-full">
          <a href={content.url} target="_blank" rel="noopener noreferrer">
            <LinkIcon className="mr-2 h-4 w-4" />
            Acessar Conteúdo
          </a>
        </Button>
      </CardFooter>
    </Card>
  )
}