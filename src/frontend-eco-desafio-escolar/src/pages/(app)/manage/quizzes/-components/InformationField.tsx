import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Textarea } from '@/components/ui/textarea';
import { TurmaMultipleSelector } from '@/components/TurmaMultipleSelector';
import { cn } from '@/lib/utils';
import { format } from 'date-fns';
import { CalendarIcon } from 'lucide-react';

interface InformationFieldProps {
    form: any;
}

export function InformationField({ form }: InformationFieldProps) {
    return (
        <Card>
            <CardHeader>
                <CardTitle>Informações do Quiz</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
                <FormField
                    control={form.control}
                    name="title"
                    render={({ field }) => (
                        <FormItem><FormLabel>Título do Quiz</FormLabel><FormControl><Input {...field} placeholder="Ex: Quiz da Reciclagem" /></FormControl><FormMessage /></FormItem>
                    )}
                />
                <FormField
                    control={form.control}
                    name="description"
                    render={({ field }) => (
                        <FormItem><FormLabel>Descrição (Opcional)</FormLabel><FormControl><Textarea {...field} placeholder="Instruções para os alunos" /></FormControl><FormMessage /></FormItem>
                    )}
                />
                <FormField
                    control={form.control}
                    name="deadline"
                    render={({ field }) => (
                        <FormItem className="flex flex-col"><FormLabel>Prazo (Opcional)</FormLabel><Popover>
                            <PopoverTrigger asChild>
                                <FormControl>
                                    <Button variant="outline" className={cn("pl-3 text-left font-normal", !field.value && "text-muted-foreground")}>
                                        {field.value ? format(field.value, 'PPP') : <span>Escolha uma data</span>}
                                        <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                                    </Button>
                                </FormControl>
                            </PopoverTrigger>
                            <PopoverContent className="w-auto p-0" align="start">
                                <Calendar mode="single" selected={field.value} onSelect={field.onChange} />
                            </PopoverContent>
                        </Popover><FormMessage /></FormItem>
                    )}
                />
                <FormField
                    control={form.control}
                    name="turmas"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Turmas Vinculadas (Opcional)</FormLabel>
                            <FormControl>
                                <TurmaMultipleSelector
                                    selectedIds={(field.value || []) as number[]}
                                    onChange={field.onChange}
                                />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />
            </CardContent>
        </Card>
    );
}