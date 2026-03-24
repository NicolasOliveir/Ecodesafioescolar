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

interface DesafioAIGeneratorProps {
  turmaId?: number;
  onDesafioGenerated?: (desafio: any) => void;
}

export function DesafioAIGenerator({ turmaId, onDesafioGenerated }: DesafioAIGeneratorProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    tema: '',
    nivelEnsino: '',
    dificuldade: 'Médio',
    tipoEvidencia: 'foto',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    try {
      const params = turmaId ? `?turmaId=${turmaId}` : '';
      const response = await fetch(`/api/desafios/generate-ai${params}`, {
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
        throw new Error('Erro ao gerar desafio com IA');
      }

      const desafio = await response.json();
      onDesafioGenerated?.(desafio);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro desconhecido');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Gerar Desafio com Inteligência Artificial</CardTitle>
        <CardDescription>
          Utilize IA para criar desafios práticos sobre sustentabilidade
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="tema">Tema do Desafio *</Label>
            <Input
              id="tema"
              placeholder="Ex: Economia de água, Compostagem, Plantio de árvores..."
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
              <Label htmlFor="tipoEvidencia">Tipo de Evidência</Label>
              <Select
                value={formData.tipoEvidencia}
                onValueChange={(value) => setFormData({ ...formData, tipoEvidencia: value })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="foto">Foto</SelectItem>
                  <SelectItem value="video">Vídeo</SelectItem>
                  <SelectItem value="texto">Texto/Relatório</SelectItem>
                </SelectContent>
              </Select>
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
                Gerando desafio...
              </>
            ) : (
              'Gerar Desafio com IA'
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}

