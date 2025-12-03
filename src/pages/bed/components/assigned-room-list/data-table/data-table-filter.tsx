import { Input } from '@/components/ui/input';
import { useDebounceInput } from '@/hooks/use-debounce-input';
import {
  resetBedPageAssignedGlobalFilter,
  setBedPageAssignedGlobalFilter
} from '@/pages/bed/state/store/assigned-room/use-assigned-global-filter-store';
import { Search } from 'lucide-react';
import React, { HTMLAttributes } from 'react';

export const DataTableFilter = ({
  ...props
}: HTMLAttributes<HTMLInputElement>) => {
  const [inputValue, setInputValue] = React.useState('');
  const debouncedValue = useDebounceInput({
    value: inputValue,
    delay: 500
  });

  React.useEffect(() => {
    setBedPageAssignedGlobalFilter(debouncedValue);
    return () => {
      resetBedPageAssignedGlobalFilter();
    };
  }, [debouncedValue]);

  return (
    <div className='dark:bg-[#3C3C40] dark:border dark:border-[#4D4D4D] p-2 mx-auto relative rounded-sm'>
      <div className='absolute top-[14px] left-4'>
        <Search size={20} className='text-[#969696]' />
      </div>
      <Input
        {...props}
        // type='text'
        className='w-full h-8 pl-8 bg-search-toolbar shadow-search-shadow'
        placeholder='Search...'
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
      />
    </div>
  );
};
