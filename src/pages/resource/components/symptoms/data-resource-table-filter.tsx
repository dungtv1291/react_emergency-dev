import { Input } from '@/components/ui/input';
import { useDebounceInput } from '@/hooks/use-debounce-input';
import { Table } from '@tanstack/react-table';
import { Search } from 'lucide-react';
import React from 'react';
interface DataResourceTableGlobalFilterProps<TData> {
  table: Table<TData>;
}
export const DataResourceTableGlobalFilter = <TData,>({
  table
}: DataResourceTableGlobalFilterProps<TData>) => {
  const [filterValue, setFilterValue] = React.useState('');
  const debouncedFilterValue = useDebounceInput({
    value: filterValue,
    delay: 500
  });

  React.useEffect(() => {
    table.setGlobalFilter(debouncedFilterValue);
  }, [debouncedFilterValue]);
  return (
    <div className='relative'>
      <div className='absolute left-2 top-[6px]'>
        <Search size={20} className='text-[#969696]' />
      </div>
      <Input
        value={filterValue ?? ''}
        placeholder='Search...'
        onChange={(e) => setFilterValue(e.target.value)}
        className='h-8 w-52 bg-[#252526] pl-8
        shadow-[inset_0px_2px_3px_#00000029,0px_0px_2px_#FFFFFF14]'
      />
    </div>
  );
};
