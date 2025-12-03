import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { filterOptions } from '@/domain/case/hooks/use-search-query';
import { cn } from '@/lib/utils';
import React from 'react';

interface CaseDataTableColumnFilterProps {
  onCaseTypeChange: (value: string) => void;
  caseType: string;
}

export const CaseDataTableColumnFilter = ({
  onCaseTypeChange,
  caseType
}: CaseDataTableColumnFilterProps) => {
  const [selectedCaseType, setSelectedCaseType] =
    React.useState<string>(caseType);

  const handleCheckboxChange = (caseTypeId: string) => {
    setSelectedCaseType(caseTypeId);
    onCaseTypeChange(caseTypeId);
  };

  return (
    <div className='flex items-center p-3 justify-center gap-5'>
      {/* <img src="/patient/images/filter.png" alt="" className='w-6' /> */}
      <span className='text-sm font-semibold dark:text-gray-300'>
        조건내 검색
      </span>
      {filterOptions.map((option) => (
        <div key={option.id} className='flex items-center space-x-1'>
          <Checkbox
            id={option.id}
            checked={selectedCaseType === option.id || selectedCaseType === ''}
            onCheckedChange={() => handleCheckboxChange(option.id)}
            className={cn(
              'w-3 h-3 border-none rounded-none',
              'data-[state=checked]:text-white',
              'data-[state=checked]:bg-gray-400',
              'data-[state=checked]:[&>span]:scale-[0.7]',
              'flex items-center justify-center',
              'bg-[rgba(0,0,0,0.3)]',
              selectedCaseType === option.id || selectedCaseType === ''
                ? 'opacity-100'
                : 'opacity-60'
            )}
          />
          <Label
            htmlFor={option.id}
            className={cn(
              'relative',
              'dark:text-gray-300',
              'text-sm transition-opacity duration-200',
              'flex items-center justify-center',
              'after:content-[""] after:absolute after:-right-3 after:top-1 after:w-px after:h-3 after:bg-[#807f7f]',
              selectedCaseType === option.id || selectedCaseType === ''
                ? 'opacity-100'
                : 'opacity-40'
            )}>
            {option.label}
          </Label>
        </div>
      ))}
    </div>
  );
};
