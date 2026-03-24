import { Card } from '@/components/ui/card';
import { cn } from '@/lib/utils';

export interface RankingEntry {
  id: string;
  rank: number;
  name: string;
  points: number;
  challenges: number;
}

interface RankingListProps {
  entries: RankingEntry[];
  highlightUserId?: string;
  baselinePoints: number;
}

export function RankingList({
  entries,
  highlightUserId,
  baselinePoints,
}: RankingListProps) {
  if (entries.length === 0) {
    return null;
  }

  const calculateWidth = (points: number) => {
    const minWidthPercent = 25;

    if (baselinePoints === 0 || points === 0) {
      return `${minWidthPercent}%`;
    }

    const percentage = (points / baselinePoints) * 100;
    return `${Math.max(Math.min(percentage, 100), minWidthPercent)}%`;
  };

  return (
    <Card className="flex flex-col gap-2  p-4 rounded-t-none rounded-b-xl ">
      {entries.map((entry) => {
        const barWidth = calculateWidth(entry.points);

        return (
          <div
            key={entry.id}
            className="relative w-full p-2  rounded-md flex justify-between "
          >
            <div
              className={cn(
                'absolute inset-y-0 left-0 bg-primary/40 rounded-r-md flex items-center justify-end pr-2',
                entry.id === highlightUserId &&
                  'bg-primary text-white font-semibold ',
              )}
              style={{ width: barWidth }}
            >
              <span className="hidden sm:flex text-lg font-bold text-muted-foreground">
                {entry.points}
              </span>
            </div>
            <div className="relative z-10 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <span className="w-6 shrink-0 text-center text-sm font-bold text-muted-foreground">
                  {entry.rank}
                </span>
                <span>
                  {entry.name}
                  {entry.id === highlightUserId && ' (Você)'}
                </span>
              </div>
            </div>
            <span className="sm:hidden flex text-lg font-bold text-muted-foreground">
              {entry.points}
            </span>
          </div>
        );
      })}
    </Card>
  );
}
