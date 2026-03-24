import { Skeleton } from '../skeleton';

export function TableSkeleton() {
  return (
    <main className="rounded-md border">
      <div className="w-full">
        {/* Cabeçalho da tabela */}
        <div className="flex border-b">
          <Skeleton className="h-12 flex-1 m-2" />
          <Skeleton className="h-12 flex-1 m-2" />
          <Skeleton className="h-12 flex-1 m-2" />
          <Skeleton className="h-12 flex-1 m-2" />
        </div>
        {/* Linhas da tabela */}
        <div className="p-2 space-y-2">
          {Array.from({ length: 10 }).map((_, i) => (
            <Skeleton key={i} className="h-10 w-full" />
          ))}
        </div>
      </div>
    </main>
  );
}
