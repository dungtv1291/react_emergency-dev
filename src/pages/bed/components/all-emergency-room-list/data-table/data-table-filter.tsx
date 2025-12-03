import { Input } from '@/components/ui/input';
import { useDebounceInput } from '@/hooks/use-debounce-input';
import {
  resetBedPageAllEmergencyGlobalFilter,
  setBedPageAllEmergencyGlobalFilter
} from '@/pages/bed/state/store/all-emergency-room/use-all-emergency-global-filter-store';
import { Search } from 'lucide-react';
import React from 'react';

export const DataTableFilter = () => {
  const [inputValue, setInputValue] = React.useState('');
  const debouncedValue = useDebounceInput({
    value: inputValue,
    delay: 200
  });

  React.useEffect(() => {
    setBedPageAllEmergencyGlobalFilter(debouncedValue);
    return () => {
      resetBedPageAllEmergencyGlobalFilter();
    };
  }, [debouncedValue]);

  return (
    <div className='dark:bg-[#3C3C40] dark:border dark:border-[#4D4D4D] w-full p-2 mx-auto relative rounded-sm'>
      <div className='absolute top-[14px] left-4'>
        <Search size={20} className='text-[#969696]' />
      </div>
      <Input
        type='text'
        placeholder='Search...'
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        className='w-full h-8 pl-8 bg-search-toolbar shadow-search-shadow'
      />
    </div>
  );
};
