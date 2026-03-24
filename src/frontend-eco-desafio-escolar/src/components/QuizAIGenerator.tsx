import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Loader2 } from 'lucide-react';

interface QuizAIGeneratorProps {
  turmaId?: number;
  onQuizGenerated?: (quiz: any) => void;
}

export function QuizAIGenerator({ turmaId, onQuizGenerated }: QuizAIGeneratorProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    tema: '',
    nivelEnsino: '',
    dificuldade: 'Médio',
    numeroPerguntas: 5,
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    try {
      const params = turmaId ? `?turmaId=${turmaId}` : '';
      const response = await fetch(`/api/quizzes/generate-ai${params}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        if (response.status === 503) {
          throw new Error('Serviço de IA não está disponível. Verifique a configuração da API Key.');
        }
        throw new Error('Erro ao gerar quiz com IA');
      }

      const quiz = await response.json();
      onQuizGenerated?.(quiz);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro desconhecido');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Gerar Quiz com Inteligência Artificial</CardTitle>
        <CardDescription>
          Utilize IA para criar quizzes educacionais sobre sustentabilidade
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="tema">Tema do Quiz *</Label>
            <Input
              id="tema"
              placeholder="Ex: Reciclagem de plástico, Energia solar, Desmatamento..."
              value={formData.tema}
              onChange={(e) => setFormData({ ...formData, tema: e.target.value })}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="nivelEnsino">Nível de Ensino</Label>
            <Select
              value={formData.nivelEnsino}
              onValueChange={(value) => setFormData({ ...formData, nivelEnsino: value })}
            >
              <SelectTrigger>
                <SelectValue placeholder="Selecione o nível" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Fundamental I">Fundamental I (1º ao 5º ano)</SelectItem>
                <SelectItem value="Fundamental II">Fundamental II (6º ao 9º ano)</SelectItem>
                <SelectItem value="Médio">Ensino Médio</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="dificuldade">Dificuldade</Label>
              <Select
                value={formData.dificuldade}
                onValueChange={(value) => setFormData({ ...formData, dificuldade: value })}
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

            <div className="space-y-2">
              <Label htmlFor="numeroPerguntas">Número de Perguntas</Label>
              <Input
                id="numeroPerguntas"
                type="number"
                min="3"
                max="10"
                value={formData.numeroPerguntas}
                onChange={(e) =>
                  setFormData({ ...formData, numeroPerguntas: parseInt(e.target.value) })
                }
              />
            </div>
          </div>

          {error && (
            <Alert variant="destructive">
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          <Button type="submit" disabled={isLoading} className="w-full">
            {isLoading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Gerando quiz...
              </>
            ) : (
              'Gerar Quiz com IA'
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}

