import { flexRender, type Header } from '@tanstack/react-table';
import {
  ArrowDown,
  ArrowDownAZ,
  ArrowUp,
  ArrowUpAZ,
  ChevronDown,
  Filter,
  FilterX,
  X,
} from 'lucide-react';
import { useState } from 'react';

import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { TableHead } from '@/components/ui/table';
import { FilterModal } from './FilterModal';

interface DataTableThProps<TData, TValue> {
  header: Header<TData, TValue>;
}

export function DataTableTh<TData, TValue>({
  header,
}: DataTableThProps<TData, TValue>) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { column } = header;

  const columnName =
    typeof column.columnDef.header === 'string'
      ? column.columnDef.header
      : column.id;

  const handleFilterSubmit = (value: string) => {
    column.setFilterValue(value);
  };

  const SortIndicator = () => {
    const sorted = column.getIsSorted();
    if (sorted === 'desc') {
      return <ArrowDown className="h-4 w-4" />;
    }
    if (sorted === 'asc') {
      return <ArrowUp className="h-4 w-4" />;
    }
    return null;
  };

  const FilterIndicator = () => {
    if (column.getIsFiltered()) {
      return <Filter className="h-4 w-4 mr-1" />;
    }
    return null;
  };

  return (
    <>
      <TableHead
        key={header.id}
        style={{ width: header.getSize() }}
        className="sticky top-0 z-10 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60"
      >
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            {(column.getCanSort() || column.getCanFilter()) && (
              <Button
                variant="ghost"
                className="w-full flex justify-between px-2"
              >
                <div className="flex items-center gap-0.5">
                  <FilterIndicator />
                  {flexRender(column.columnDef.header, header.getContext())}
                  <SortIndicator />
                </div>
                <ChevronDown className="h-4 w-4" />
              </Button>
            )}
          </DropdownMenuTrigger>
          <DropdownMenuContent align="start">
            {/* --- Seção de Ordenação --- */}
            {column.getCanSort() && (
              <>
                <DropdownMenuItem onClick={() => column.toggleSorting(false)}>
                  <ArrowUpAZ className="mr-2 h-4 w-4" />
                  Ordenar Ascendente
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => column.toggleSorting(true)}>
                  <ArrowDownAZ className="mr-2 h-4 w-4" />
                  Ordenar Descendente
                </DropdownMenuItem>
                {column.getIsSorted() && (
                  <>
                    <DropdownMenuItem onClick={() => column.clearSorting()}>
                      <X className="mr-2 h-4 w-4" />
                      Limpar Ordenação
                    </DropdownMenuItem>
                  </>
                )}
              </>
            )}
            {/* --- Seção de Filtro --- */}
            {column.getCanFilter() && (
              <>
                <DropdownMenuSeparator />
                <DropdownMenuItem onSelect={() => setIsModalOpen(true)}>
                  <Filter className="mr-2 h-4 w-4" />
                  Filtrar...
                </DropdownMenuItem>
                {column.getIsFiltered() && (
                  <DropdownMenuItem
                    onClick={() => column.setFilterValue(undefined)}
                  >
                    <FilterX className="mr-2 h-4 w-4" />
                    Limpar Filtro
                  </DropdownMenuItem>
                )}
              </>
            )}
          </DropdownMenuContent>
        </DropdownMenu>
      </TableHead>
      <FilterModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleFilterSubmit}
        columnName={columnName}
      />
    </>
  );
}
