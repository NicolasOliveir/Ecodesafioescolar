import type { ReactNode, ElementType } from 'react';
import { twMerge } from 'tailwind-merge';

interface PageBaseProps {
  title: string;
  icon: ElementType;
  children: ReactNode;
  className?: string;
  rightSection?: ReactNode;
}

export function PageBase({
  title,
  icon: Icon,
  children,
  className,
  rightSection,
}: PageBaseProps) {
  return (
    <div
      className={twMerge(
        'flex w-full max-w-[1632px] flex-col gap-4 p-4 sm:gap-6 sm:p-6 xl:gap-8 xl:p-8',
        className,
      )}
    >
      <div className="flex flex-wrap items-center gap-2 sm:gap-4">
        <div className="flex h-auto w-auto items-center justify-center rounded-md bg-primary p-2 text-primary-foreground">
          <Icon className="h-4 w-4 sm:h-5 sm:w-5" />
        </div>
        <h1 className="whitespace-nowrap text-2xl font-bold sm:text-3xl">
          {title}
        </h1>
        <div className="ml-auto flex items-center gap-2">{rightSection}</div>
      </div>
      {children}
    </div>
  );
}
