import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';

// Icons
import { PlusCircle, Trash2 } from 'lucide-react';
import { useFieldArray } from "react-hook-form";


type QuestionFieldProps = {
    control: any; // Tipo do `form.control`
    qIndex: number;
    removeQuestion: (index: number) => void;
};

export function QuestionField({ control, qIndex, removeQuestion }: QuestionFieldProps) {
    const { fields: alternativeFields, append: appendAlternative, remove: removeAlternative } = useFieldArray({
        control,
        name: `questions.${qIndex}.alternatives`,
    });

    return (
        <Card className="bg-muted/30">
            <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>Pergunta {qIndex + 1}</CardTitle>
                <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    onClick={() => removeQuestion(qIndex)}
                >
                    <Trash2 className="h-4 w-4 text-destructive" />
                </Button>
            </CardHeader>
            <CardContent className="space-y-6">
                {/* Campo da Pergunta */}
                <FormField
                    control={control}
                    name={`questions.${qIndex}.questionText`}
                    render={({ field }) => (
                        <FormItem><FormLabel>Texto da Pergunta</FormLabel><FormControl><Input {...field} placeholder="Qual a cor do céu?" /></FormControl><FormMessage /></FormItem>
                    )}
                />
                <FormField
                    control={control}
                    name={`questions.${qIndex}.correctAnswerIndex`}
                    render={({ field }) => (
                        <FormItem className="space-y-3">
                            <FormLabel>Alternativas (Marque a correta)</FormLabel>
                            <FormControl>
                                <RadioGroup
                                    // Converte o índice (número) para string para o RadioGroup
                                    onValueChange={(value) => field.onChange(parseInt(value, 10))}
                                    value={String(field.value)}
                                    className="space-y-2"
                                >
                                    {alternativeFields.map((alternative, aIndex) => (
                                        <div key={alternative.id} className="flex items-center gap-2">
                                            <FormControl>
                                                <RadioGroupItem value={String(aIndex)} />
                                            </FormControl>

                                            <FormField
                                                control={control}
                                                name={`questions.${qIndex}.alternatives.${aIndex}.text`}
                                                render={({ field }) => (
                                                    <FormItem className="flex-1"><FormControl><Input {...field} placeholder={`Alternativa ${aIndex + 1}`} /></FormControl></FormItem>
                                                )}
                                            />
                                            <Button
                                                type="button"
                                                variant="ghost"
                                                size="icon"
                                                onClick={() => removeAlternative(aIndex)}
                                                disabled={alternativeFields.length <= 2} // Não deixa remover se só tiver 2
                                            >
                                                <Trash2 className="h-4 w-4" />
                                            </Button>
                                        </div>
                                    ))}
                                </RadioGroup>
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />
                <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => appendAlternative({ text: '' })}
                >
                    <PlusCircle className="mr-2 h-4 w-4" />
                    Adicionar Alternativa
                </Button>
            </CardContent>
        </Card>
    );
}