import { Input } from '@/components/ui/input';
import { SearchIcon } from 'lucide-react';
import React from 'react';
import { useDebounceInput } from '@/hooks/use-debounce-input';
interface SearchProps {
  onSearchChange: (value: string) => void;
}
export const Search = ({ onSearchChange }: SearchProps) => {
  const [searchTerm, setSearchTerm] = React.useState('');
  const debouncedValue = useDebounceInput({ value: searchTerm, delay: 500 });

  React.useEffect(() => {
    onSearchChange(debouncedValue);
  }, [debouncedValue]);
  return (
    <div>
      <div className='relative'>
        <SearchIcon className='absolute left-2.5 top-2.5 size-4 text-gray-500 dark:text-gray-400' />
        <Input
          className='bg-white pl-8 sm:w-[300px] md:w-[200px] lg:w-[300px]'
          placeholder='Search orders...'
          type='search'
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>
    </div>
  );
};
