// 1. Importar 'useEffect' e 'useMemo' do React
import { useEffect, useMemo } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { object, string, type InferType } from 'yup';
import { IMaskInput } from 'react-imask';
import { cn } from '@/lib/utils';

// shadcn/ui components
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';

// Ícones
import { Building2, FileText, MapPin, Phone, Check } from 'lucide-react';

// --- Validação (Yup) ---
const schema = object({
 name: string().required('O nome da escola é obrigatório'),
 cnpj: string().required('O CNPJ é obrigatório'),
 address: string().required('O endereço é obrigatório'),
 phone: string().required('O telefone é obrigatório'),
});
export type SchoolFormData = InferType<typeof schema>;

// --- Props do Formulário Reutilizável ---
interface SchoolFormProps {
 onSubmit: (data: SchoolFormData) => void;
 isSubmitting: boolean;
 submitText?: string;
 initialData?: any; // Dados para preencher (modo de edição)
}

// --- Componente do Formulário ---
export function SchoolForm({
 onSubmit,
 isSubmitting,
 submitText = 'Salvar',
 initialData,
}: SchoolFormProps) {

  // Mapeia os dados da API (se existirem) para os 'defaultValues'
  const defaultValues = useMemo(() => {
    return {
      name: initialData?.nome || '',
      cnpj: initialData?.cnpj || '',
      address: initialData?.endereco || '',
      phone: initialData?.telefone || '',
    };
  }, [initialData]);

 const form = useForm<SchoolFormData>({
  resolver: yupResolver(schema),
  defaultValues: defaultValues,
 });

  // Efeito para preencher o formulário quando os dados (initialData)
  // chegarem do useQuery (evita campos "congelados")
  useEffect(() => {
    if (initialData) {
      const mappedData = {
        name: initialData.nome || '',
        cnpj: initialData.cnpj || '',
        address: initialData.endereco || '',
        phone: initialData.telefone || '',
      };
      form.reset(mappedData); // Preenche o formulário
    }
  }, [initialData, form.reset]);

  // Estilos do Input do Shadcn
  const shadcnInputStyle = "flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50";

 return (
  <Form {...form}>
   <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        
    {/* Campo Nome da Escola (Sem máscara) */}
    <FormField
     control={form.control}
     name="name"
     render={({ field }) => (
      <FormItem>
       <FormLabel>Nome da Escola</FormLabel>
       <FormControl>
        <div className="relative">
         <Building2 className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
         <Input placeholder="Ex: Escola Municipal Sol Nascente" {...field} className="pl-10" />
        </div>
       </FormControl>
       <FormMessage />
      </FormItem>
     )}
    />

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
     {/* Campo CNPJ (Com máscara) */}
     <FormField
      control={form.control}
      name="cnpj"
      render={({ field }) => (
       <FormItem>
        <FormLabel>CNPJ</FormLabel>
        <FormControl>
         <div className="relative">
          <FileText className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <IMaskInput
                      mask="00.000.000/0000-00"
                      onAccept={(value: any) => field.onChange(value)}
                      onBlur={field.onBlur}
                      name={field.name}
                      inputRef={field.ref}
                      value={field.value}
                      className={cn(shadcnInputStyle, "pl-10")}
                      placeholder="00.000.000/0000-00"
          />
         </div>
        </FormControl>
        <FormMessage />
       </FormItem>
      )}
     />

          {/* Campo Telefone (Com máscara) */}
     <FormField
      control={form.control}
      name="phone"
      render={({ field }) => (
       <FormItem>
        <FormLabel>Telefone</FormLabel>
        <FormControl>
         <div className="relative">
          <Phone className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <IMaskInput
                      mask="(00) 0000[0]-0000" 
                      onAccept={(value: any) => field.onChange(value)}
                      onBlur={field.onBlur}
                      name={field.name}
                      inputRef={field.ref}
                      value={field.value}
                      className={cn(shadcnInputStyle, "pl-10")}
                      placeholder="(00) 00000-0000"
          />
         </div>
        </FormControl>
        <FormMessage />
       </FormItem>
      )}
     />
        </div>

        {/* Campo Endereço (Sem máscara) */}
    <FormField
     control={form.control}
     name="address"
     render={({ field }) => (
      <FormItem>
       <FormLabel>Endereço Completo</FormLabel>
       <FormControl>
        <div className="relative">
         <MapPin className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
         <Input placeholder="Rua, Número, Bairro, Cidade - UF" {...field} className="pl-10" />
        </div>
       </FormControl>
       <FormMessage />
      </FormItem>
     )}
    />
        
    <Button type="submit" className="w-full" disabled={isSubmitting}>
     <Check className="mr-2 h-4 w-4" />
     {isSubmitting ? 'Salvando...' : submitText}
    </Button>
   </form>
  </Form>
 );
}
