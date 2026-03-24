import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { Card } from '@/components/ui/card';

// Tipos
export type ClassOption = {
  id: string;
  name: string;
};

interface RankingAdminControlsProps {
  classes: ClassOption[];
  onClassChange: (id: string | null) => void;
  onPeriodChange: (period: string) => void;
}

export function RankingAdminControls({
  classes,
  onClassChange,
  onPeriodChange,
}: RankingAdminControlsProps) {

  return (
    <Card className="my-8 flex flex-col gap-4 rounded-lg p-4 md:flex-row">
      {/* Filtro por Turma */}
      <div className="flex-1 space-y-2">
        <Label htmlFor="class-filter">Filtrar por Turma</Label>
        <Select
          onValueChange={(value) => onClassChange(value === 'all' ? null : value)}
        >
          <SelectTrigger id="class-filter">
            <SelectValue placeholder="Selecione uma turma" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Todas as Turmas</SelectItem>
            {classes?.map((cls) => (
              <SelectItem key={cls.id} value={cls.id}>
                {cls.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Filtro por Período */}
      <div className="flex-1 space-y-2">
        <Label htmlFor="period-filter">Filtrar por Período</Label>
        <Select
          onValueChange={(value) => onPeriodChange(value)}
          defaultValue="geral"
        >
          <SelectTrigger id="period-filter">
            <SelectValue placeholder="Ranking Geral" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="geral">Ranking Geral</SelectItem>
            <SelectItem value="turma">Por Turma</SelectItem>
          </SelectContent>
        </Select>
      </div>
    </Card>
  );
}



