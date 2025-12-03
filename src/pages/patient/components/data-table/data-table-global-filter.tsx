import { Table } from '@tanstack/react-table';

import { Input } from '@/components/ui/input';
import { PatientVOSchema } from '@/domain/patient/schema/patientVO-schema';
import { useDebounceInput } from '@/hooks/use-debounce-input';
import { cn } from '@/lib/utils';
import { Search } from 'lucide-react';
import React, { HTMLAttributes } from 'react';

interface DataTableGlobalFilterProps<TData> {
  table: Table<TData>;
  onFilterStart?: (action: string) => void;
}
export const DataTableGlobalFilter = <TData extends PatientVOSchema>({
  table,
  className,
  onFilterStart,
  ...props
}: DataTableGlobalFilterProps<TData> & HTMLAttributes<HTMLInputElement>) => {
  const [searchTerm, setSearchTerm] = React.useState('');
  const debouncedValue = useDebounceInput({ value: searchTerm, delay: 500 });

  React.useEffect(() => {
    table.setGlobalFilter(debouncedValue);
  }, [debouncedValue, table]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = e.target.value;

    // 필터 시작 시점 알림
    if (onFilterStart && searchTerm !== newValue) {
      const action = newValue ? '글로벌 필터 적용' : '글로벌 필터 초기화';
      onFilterStart(action);
    }

    setSearchTerm(newValue);
  };

  return (
    <div className='relative'>
      <Search className='absolute left-3 top-[15px] transform -translate-y-1/2 w-4 h-4 text-gray-400 xl:w-5 xl:h-5 xl:top-4 lg:top-4' />
      <Input
        {...props}
        value={searchTerm}
        placeholder='Search...'
        onChange={handleChange}
        className={cn(
          'lg:h-8 h-7 w-full pl-8 xl:pl-10 xl:placeholder:text-base placeholder:text-sm lg:pl-9 bg-search-toolbar shadow-search-shadow',
          className
        )}
      />
    </div>
  );
};
