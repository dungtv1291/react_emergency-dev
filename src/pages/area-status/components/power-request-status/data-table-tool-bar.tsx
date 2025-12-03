import { Input } from '@/components/ui/input';
import { useEffect, useState } from 'react';
import { Search } from 'lucide-react';
import { useDebounceInput } from '@/hooks/use-debounce-input';
import { Table } from '@tanstack/react-table';
import { V2EmergencyTransferSchema } from '@/domain/area-status/schema/v2-emergency-transfer';

interface DataTableToolBarProps<TData> {
  table: Table<TData>;
}

export const DataTableToolBar = <TData extends V2EmergencyTransferSchema>({
  table,
}: DataTableToolBarProps<TData>) => {
  const [searchInputValue, setSearchInputValue] = useState('');
  const debouncedValue = useDebounceInput({ value: searchInputValue, delay: 300 });

  useEffect(() => {
    table.setGlobalFilter(debouncedValue);
  }, [debouncedValue]);

  return (
    <div className='flex items-center justify-between bg-[#3C3C40] border border-[#4D4D4D] px-3 py-2 rounded-md'>
     <div className='relative'>
          <Input
            className='h-8 pl-8 w-40 bg-search-toolbar shadow-search-shadow'
            placeholder='Search...'
            value={searchInputValue}
            onChange={(e) => setSearchInputValue(e.target.value)}
          />
          <Search size={18} className='absolute top-2 left-2 text-gray-400' />
        </div>
    </div>
  );
};
