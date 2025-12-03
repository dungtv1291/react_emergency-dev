import { Input } from '@/components/ui/input';
import { TransferIncomingSchema } from '@/domain/transfer/schema/transfer-patient-fetch-schema';
import { useDebounceInput } from '@/hooks/use-debounce-input';
import { cn } from '@/lib/utils';
import { Table } from '@tanstack/react-table';
import { Search } from 'lucide-react';
import React, { HTMLAttributes } from 'react';

interface IncomingDataTableToolbarGlobalFilterProps<TData> {
  table: Table<TData>;
}

export const IncomingDataTableToolbarGlobalFilter = <
  TData extends TransferIncomingSchema
>({
  table,
  className,
  ...props
}: IncomingDataTableToolbarGlobalFilterProps<TData> &
  HTMLAttributes<HTMLInputElement>) => {
  const [searchTerm, setSearchTerm] = React.useState('');
  const debouncedValue = useDebounceInput({ value: searchTerm, delay: 500 });

  React.useEffect(() => {
    table.setGlobalFilter(debouncedValue);
  }, [debouncedValue, table]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = e.target.value;
    setSearchTerm(newValue);
  };
  return (
    <div className='relative'>
      <Search size={18} className='absolute top-1.5 left-2 text-[#a3a3a3]' />
      <Input
        {...props}
        className={cn(
          'w-30',
          'h-8',
          'pl-8',
          // 'xl:placeholder:text-base',
          'bg-search-toolbar shadow-search-shadow',
          className
        )}
        placeholder='Search...'
        onChange={handleChange}
      />
    </div>
  );
};
