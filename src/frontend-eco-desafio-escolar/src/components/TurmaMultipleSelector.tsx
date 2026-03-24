import { Checkbox } from '@/components/ui/checkbox';
import { FormControl, FormItem, FormLabel } from '@/components/ui/form';
import { ScrollArea } from '@/components/ui/scroll-area';
import { useGetClasses } from '@/features/admin-users-feature/classes-feature/hooks/use-get-classes';
import { Loader2 } from 'lucide-react';

interface TurmaMultipleSelectorProps {
  selectedIds: number[];
  onChange: (selectedIds: number[]) => void;
  disabled?: boolean;
}

export function TurmaMultipleSelector({
  selectedIds,
  onChange,
  disabled = false,
}: TurmaMultipleSelectorProps) {
  const { data: classes, isLoading, isError } = useGetClasses();

  const handleToggle = (classId: number) => {
    const newSelection = selectedIds.includes(classId)
      ? selectedIds.filter((id) => id !== classId)
      : [...selectedIds, classId];
    onChange(newSelection);
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-8">
        <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
        <span className="ml-2 text-sm text-muted-foreground">
          Carregando turmas...
        </span>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="text-sm text-destructive">
        Erro ao carregar turmas. Tente novamente.
      </div>
    );
  }

  if (!classes || classes.length === 0) {
    return (
      <div className="text-sm text-muted-foreground">
        Nenhuma turma disponível.
      </div>
    );
  }

  return (
    <ScrollArea className="h-48 w-full rounded-md border p-4">
      <div className="space-y-2">
        {classes.map((classItem) => (
          <FormItem
            key={classItem.id}
            className="flex flex-row items-start space-x-3 space-y-0"
          >
            <FormControl>
              <Checkbox
                checked={selectedIds.includes(Number(classItem.id))}
                onCheckedChange={() => handleToggle(Number(classItem.id))}
                disabled={disabled}
              />
            </FormControl>
            <FormLabel className="font-normal cursor-pointer">
              {classItem.name}
              {classItem.year && classItem.shift && (
                <span className="text-xs text-muted-foreground ml-2">
                  ({classItem.year} - {classItem.shift})
                </span>
              )}
            </FormLabel>
          </FormItem>
        ))}
      </div>
    </ScrollArea>
  );
}

