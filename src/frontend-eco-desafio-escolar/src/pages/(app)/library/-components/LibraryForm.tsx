// (app)/manage/library/-components/LibraryForm.tsx
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { type InferType } from 'yup';

// --- INÍCIO DA CORREÇÃO ---
// 1. Importe 'useEffect' e 'useMemo' do React
import { useEffect, useMemo } from 'react';
// --- FIM DA CORREÇÃO ---

import { libraryContentSchema } from '@/schemas/library-content-schema';

// Componentes de UI (sem alteração)
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Check, FileText, Link as LinkIcon, Video } from 'lucide-react';

// Tipo do formulário
export type LibraryFormData = InferType<typeof libraryContentSchema>;

// Props (sem alteração)
interface LibraryFormProps {
  onSubmit: (data: LibraryFormData) => void; 
  isSubmitting: boolean;
  submitText?: string;
  initialData?: any; 
}

export function LibraryForm({
  onSubmit,
  isSubmitting,
  submitText = 'Salvar',
  initialData,
}: LibraryFormProps) {

  // 'defaultValues' é usado APENAS para a renderização inicial
  // (Funciona bem para o modo 'create', ou na primeira renderização do 'edit'
  // antes dos dados chegarem)
  const defaultValues = useMemo(() => {
    return {
      title: initialData?.titulo || '',
      description: initialData?.descricao || '',
      type: initialData?.tipo_conteudo || 'ARTICLE',
      url: initialData?.url_conteudo || '',
      tagsString: initialData?.tags || '',
    };
  }, [initialData]);

  const form = useForm<LibraryFormData>({
    resolver: yupResolver(libraryContentSchema),
    defaultValues: defaultValues, // Define os valores iniciais
  });

  // --- INÍCIO DA CORREÇÃO ---
  // 2. Use 'useEffect' para preencher o formulário quando 'initialData' chegar
  useEffect(() => {
    // Se 'initialData' (vindo do useQuery) for carregado
    if (initialData) {
      // Mapeia os dados da API para o formato do formulário
      const mappedData = {
        title: initialData.titulo || '',
        description: initialData.descricao || '',
        type: initialData.tipo_conteudo || 'ARTICLE',
        url: initialData.url_conteudo || '',
        tagsString: initialData.tags || '',
      };
      
      // 'form.reset()' atualiza o estado interno do react-hook-form
      // Isso preenche os campos e permite que o usuário os edite
      form.reset(mappedData);
    }
    // Este efeito deve rodar sempre que 'initialData' mudar
  }, [initialData, form.reset]); 
  // --- FIM DA CORREÇÃO ---

  // 3. REMOVA o bloco 'if (defaultValues && ...)' que eu sugeri antes.

  return (
    // O JSX do formulário permanece exatamente o mesmo
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        {/* Campo Título */}
        <FormField
          control={form.control}
          name="title"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Título</FormLabel>
              <FormControl>
                <Input
                  {...field}
                  placeholder="Ex: O Ciclo da Água (Vídeo)"
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* Campo Descrição */}
        <FormField
          control={form.control}
          name="description"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Descrição</FormLabel>
              <FormControl>
                <Textarea
                  {...field}
                  placeholder="Um breve resumo sobre o conteúdo."
                  rows={4}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {/* Campo Tipo */}
          <FormField
            control={form.control}
            name="type"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Tipo de Conteúdo</FormLabel>
                <Select
                  onValueChange={field.onChange}
                  value={field.value} // Usa o 'value' do RHF
                >
                  <FormControl>
                    <SelectTrigger className="w-full">
                      <SelectValue
                        className="w-full flex-1"
                        placeholder="Selecione o tipo"
                      />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    <SelectItem value="ARTICLE">
                      <div className="flex items-center gap-2">
                        <LinkIcon className="h-4 w-4" /> Artigo Online
                      </div>
                    </SelectItem>
                    <SelectItem value="VIDEO">
                      <div className="flex items-center gap-2">
                        <Video className="h-4 w-4" /> Vídeo (YouTube,
                        Vimeo, etc.)
                      </div>
                    </SelectItem>
                     <SelectItem value="PDF">
                        <div className="flex items-center gap-2">
                          <FileText className="h-4 w-4" /> Documento PDF
                        </div>
                      </SelectItem>
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Campo URL */}
          <FormField
            control={form.control}
            name="url"
            render={({ field }) => (
              <FormItem>
                <FormLabel>URL (Link)</FormLabel>
                <FormControl>
                  <Input type="url" {...field} placeholder="https://" />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        {/* Campo Tags */}
        <FormField
          control={form.control}
          name="tagsString"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Temas (Tags)</FormLabel>
              <FormControl>
                <Input
                   {...field}
                  placeholder="Ex: Água, Reciclagem, Natureza"
                />
              </FormControl>
              <p className="text-muted-foreground text-sm">
                Separe os temas por vírgula (,).
              </p>
              <FormMessage />
            </FormItem>
          )}
        />
        {/* Botão de Criação */}
        <Button
          type="submit"
          size="lg"
          className="w-full"
         disabled={isSubmitting}
        >
          <Check className="mr-2 h-5 w-5" />
          {isSubmitting ? 'Salvando...' : submitText}
        </Button>
      </form>
    </Form>
  );
}