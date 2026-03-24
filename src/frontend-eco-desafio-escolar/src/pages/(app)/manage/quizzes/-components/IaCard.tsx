import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Loader2, Wand2 } from 'lucide-react';

interface IaCardProps {
    handleGenerateAI: (config: {
        tema: string;
        nivelEnsino?: string;
        dificuldade?: string;
        numeroPerguntas?: number;
    }) => void;
    isLoading?: boolean;
}

export function IaCard({ handleGenerateAI, isLoading }: IaCardProps) {
    const [tema, setTema] = useState('');
    const [nivelEnsino, setNivelEnsino] = useState('');
    const [dificuldade, setDificuldade] = useState('Médio');
    const [numeroPerguntas, setNumeroPerguntas] = useState(5);

    const handleGenerate = () => {
        if (!tema.trim()) {
            return;
        }

        handleGenerateAI({
            tema,
            nivelEnsino: nivelEnsino || undefined,
            dificuldade,
            numeroPerguntas,
        });
    };

    return (
        <Card>
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <Wand2 className="h-5 w-5 text-primary" />
                    Assistente de Criação com IA
                </CardTitle>
                <CardDescription>
                    Configure os parâmetros e deixe a IA gerar um quiz completo sobre sustentabilidade.
                </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="space-y-2">
                    <Label htmlFor="tema">Tema do Quiz *</Label>
                    <Input
                        id="tema"
                        placeholder="Ex: Reciclagem de plástico, Economia de água, Energia solar..."
                        value={tema}
                        onChange={(e) => setTema(e.target.value)}
                        disabled={isLoading}
                    />
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <Label htmlFor="nivelEnsino">Nível de Ensino</Label>
                        <Select
                            value={nivelEnsino}
                            onValueChange={setNivelEnsino}
                            disabled={isLoading}
                        >
                            <SelectTrigger>
                                <SelectValue placeholder="Selecione (opcional)" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="Fundamental I">Fundamental I</SelectItem>
                                <SelectItem value="Fundamental II">Fundamental II</SelectItem>
                                <SelectItem value="Médio">Ensino Médio</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="dificuldade">Dificuldade</Label>
                        <Select
                            value={dificuldade}
                            onValueChange={setDificuldade}
                            disabled={isLoading}
                        >
                            <SelectTrigger>
                                <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="Fácil">Fácil</SelectItem>
                                <SelectItem value="Médio">Médio</SelectItem>
                                <SelectItem value="Difícil">Difícil</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                </div>

                <div className="space-y-2">
                    <Label htmlFor="numeroPerguntas">Número de Perguntas</Label>
                    <Input
                        id="numeroPerguntas"
                        type="number"
                        min="3"
                        max="10"
                        value={numeroPerguntas}
                        onChange={(e) => setNumeroPerguntas(parseInt(e.target.value) || 5)}
                        disabled={isLoading}
                    />
                    <p className="text-xs text-muted-foreground">
                        Recomendado: 3-7 perguntas (tempo estimado: ~10 segundos)
                    </p>
                </div>

                <Button
                    type="button"
                    onClick={handleGenerate}
                    disabled={!tema.trim() || isLoading}
                    className="w-full"
                >
                    {isLoading ? (
                        <>
                            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                            Gerando quiz...
                        </>
                    ) : (
                        <>
                            <Wand2 className="mr-2 h-4 w-4" />
                            Gerar Quiz com IA
                        </>
                    )}
                </Button>
            </CardContent>
        </Card>
    );
}