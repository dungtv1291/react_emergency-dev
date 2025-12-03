import { Input } from '@/components/ui/input';
import { Search } from 'lucide-react';
import React from 'react';

export const DiseaseSearchInput = ({
  value,
  onChange
}: {
  value: string;
  onChange: (value: string) => void;
}) => {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onChange(e.target.value);
  };

  return (
    <div className='relative'>
      <div className='absolute left-3 top-2'>
        <Search size={18} className='dark:text-[#969696]' />
      </div>
      <Input
        type='text'
        placeholder='질환명을 입력하세요'
        value={value}
        onChange={handleChange}
        className='pl-8 w-52 bg-search-toolbar shadow-search-shadow'
      />
    </div>
  );
};
