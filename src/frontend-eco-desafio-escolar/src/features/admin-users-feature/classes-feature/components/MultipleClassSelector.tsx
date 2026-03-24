import { Checkbox } from '@/components/ui/checkbox';
import { FormControl, FormItem, FormLabel } from '@/components/ui/form';
import { ScrollArea } from '@/components/ui/scroll-area';
import type { Class } from '@/features/admin-users-feature/classes-feature/interfaces/class.models.interface';

interface MultipleClassSelectorProps {
  classes: Class[];
  selectedIds: string[];
  onChange: (selectedIds: string[]) => void;
  disabled?: boolean;
}

export function MultipleClassSelector({
  classes,
  selectedIds,
  onChange,
  disabled = false,
}: MultipleClassSelectorProps) {
  const handleToggle = (classId: string) => {
    const newSelection = selectedIds.includes(classId)
      ? selectedIds.filter((id) => id !== classId)
      : [...selectedIds, classId];
    onChange(newSelection);
  };

  if (!classes || classes.length === 0) {
    return (
      <div className="text-sm text-muted-foreground">
        Nenhuma turma disponível para a escola selecionada.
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
                checked={selectedIds.includes(classItem.id)}
                onCheckedChange={() => handleToggle(classItem.id)}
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

