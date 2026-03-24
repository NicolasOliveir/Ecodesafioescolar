import type { Table } from '@tanstack/react-table';
import { XIcon } from 'lucide-react';
import { Pill, PillButton } from '../shadcn-io/pill';

interface FilteredValuesProps<TData> {
  table: Table<TData>;
}

export function FilteredValues<TData>({ table }: FilteredValuesProps<TData>) {
  const columnFilters = table.getState().columnFilters;

  if (columnFilters.length === 0) {
    return null;
  }

  return (
    <div className="flex items-center gap-2 py-2">
      {columnFilters.map((filter) => {
        const column = table.getColumn(filter.id);
        const columnName =
          typeof column?.columnDef.header === 'string'
            ? column?.columnDef.header
            : filter.id;

        return (
          <Pill
            key={filter.id}
            className="flex items-center gap-1 rounded-full bg-secondary px-3 py-1 text-sm"
          >
            <span className="">
              {columnName}: <span>{String(filter.value)}</span>
            </span>
            <PillButton
              onClick={() => column?.setFilterValue(undefined)}
              size="icon"
              variant="ghost"
            >
              <XIcon size={12} />
            </PillButton>
          </Pill>
        );
      })}
    </div>
  );
}
