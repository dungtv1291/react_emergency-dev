import { Button, ButtonProps } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger
} from '@/components/ui/dropdown-menu';
import { cn } from '@/lib/utils';
import { Column } from '@tanstack/react-table';
import { ArrowDown, ArrowDownUp, ArrowUp } from 'lucide-react';

interface DataTableColumnHeaderProps<TData, TValue>
  extends React.HTMLAttributes<HTMLDivElement> {
  column: Column<TData, TValue>;
  title: string;
  buttonProps?: ButtonProps
}

/**
 * @SortValue 'asc' | 'desc' | false
 */
export function DataTableColumnHeader<TData, TValue>({
  column,
  title,
  className,
  buttonProps,
  ...props
}: DataTableColumnHeaderProps<TData, TValue>) {
  if (!column.getCanSort())
    return (
      <div
        className={cn(
          'flex items-center justify-center whitespace-nowrap',
          className
        )}
        {...props}>
        {title}
      </div>
    );

  return (
    <div className={cn('flex items-center h-full', className)}>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button
            variant={buttonProps?.variant || 'ghost'}
            size={buttonProps?.size || 'sm'}
            className={`h-8 data-[state=open]:bg-accent px-0 ${buttonProps?.className}`}>
            <span className='text-[14px]'>{title}</span>
            {column.getIsSorted() === 'desc' ? (
              <ArrowDown />
            ) : column.getIsSorted() === 'asc' ? (
              <ArrowUp />
            ) : (
              <ArrowDownUp className='opacity-50' />
            )}
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align='start'>
          <DropdownMenuItem onClick={() => column.toggleSorting(false)}>
            Asc
          </DropdownMenuItem>
          <DropdownMenuItem onClick={() => column.toggleSorting(true)}>
            Desc
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem onClick={() => column.clearSorting()}>
            Clear
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}
