// import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useDebounceInput } from '@/hooks/use-debounce-input';
import { SearchIcon } from 'lucide-react';
import React from 'react';
interface SearchProps {
  // onEnabledChange: (value: boolean) => void;
  onSearchChange: (value: string) => void;
  onPaginationChange: React.Dispatch<
    React.SetStateAction<{
      pageIndex: number;
      pageSize: number;
    }>
  >;
}

export const CaseDataTableSearchBar = ({
  onSearchChange
  // onPaginationChange
  // onEnabledChange,
}: SearchProps) => {
  const [searchTerm, setSearchTerm] = React.useState('');
  const debouncedValue = useDebounceInput({ value: searchTerm, delay: 500 });

  React.useEffect(() => {
    onSearchChange(debouncedValue);
  }, [debouncedValue]);
  return (
    <div className='flex items-center justify-center'>
      <div className='relative flex gap-3 items-center'>
        <SearchIcon className='absolute left-2.5 top-2 size-4 text-[#858585]' />
        <Input
          className='pl-8 bg-search-toolbar h-[30px] dark:text-gray-300'
          placeholder='Search...'
          type='search'
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        {/* <Button
          className='p-3 h-[30px] bg-[#696969] hover:bg-[#4a4a4a] shadow-none border-none dark:text-gray-300'
          variant='destructive'
          onClick={() => {
            // onEnabledChange(true);
            onPaginationChange((prev) => ({
              ...prev,
              pageIndex: 0
            }));
          }}>
          검색
        </Button> */}
      </div>
    </div>
  );
};
