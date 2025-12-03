import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { GlobalCommList } from '@/global-schema/global-comm-list/globalcomm-list-schema';
import { cn } from '@/lib/utils';

interface DataTableFacetedFilterProps {
  title?: string;
  options: {
    value: string; // detailCodeName을 value로 사용
    label: string; // UI에 표시할 라벨 (기본적으로 detailCodeName 사용)
    original: GlobalCommList; // 원본 데이터 유지
    tag: string;
  }[];
  storageKey: string;

  sharedFilterValues: Set<string>;
  handleValueChange: (
    values: string[],
    allValues: string[],
    storageKey: string
  ) => void;
  onFilterStart?: (action: string, dataLength: number) => void;
}

export default function DataTableFacetedFilter({
  title,
  options,
  sharedFilterValues,
  storageKey,
  handleValueChange,
  onFilterStart
}: DataTableFacetedFilterProps) {
  const allOptionValues = options.map((option) => option.tag);

  const isAllSelected = allOptionValues.every((val) =>
    sharedFilterValues.has(val)
  );

  return (
    <div className='flex-wrap md:flex justify-center items-center xl:gap-3 w-full'>
      <h4 className='text-sm font-bold'>{title}</h4>
      <div className='flex flex-wrap items-center gap-2 xl:gap-4 [&>div]:border-r [&>div]:border-[#4D4D4D] [&>div]:pr-2 [&>div:last-child]:border-none'>
        <div className='flex items-center space-x-1 ml-2'>
          <Checkbox
            id={`${title}-all`}
            checked={isAllSelected}
            onCheckedChange={(checked) => {
              if (onFilterStart) {
                onFilterStart(
                  checked ? '필터 적용' : '필터 초기화',
                  allOptionValues.length
                );
              }
              handleValueChange(
                checked ? allOptionValues : [],
                allOptionValues,
                storageKey
              );
            }}
            className={cn(
              'border-none rounded-none transition-colors dark:bg-black w-3 h-3 opacity-40 flex items-center justify-center data-[state=checked]:[&>span]:scale-[0.7]',
              'data-[state=checked]:text-white',
              isAllSelected && 'dark:bg-gray-400 bg-red-700 opacity-80'
            )}
          />
          <Label
            htmlFor={`${title}-all`}
            className={cn(
              'text-xs dark:text-gray-300 font-medium peer-disabled:cursor-not-allowed peer-disabled:opacity-70 flex items-center justify-center data-[state=checked]:[&>span]:scale-[0.7] lg:text-sm',
              !isAllSelected && 'dark:opacity-25'
            )}>
            전체
          </Label>
        </div>
        {options.map((option) => (
          <div key={option.original.id} className='flex items-center space-x-1'>
            <Checkbox
              id={`${title}-${option.tag}`}
              checked={sharedFilterValues.has(option.tag)}
              onCheckedChange={(checked) => {
                if (onFilterStart) {
                  onFilterStart(
                    checked ? '필터 적용' : '필터 초기화',
                    options.length
                  );
                }
                const newValues = checked
                  ? [...sharedFilterValues, option.tag]
                  : [...sharedFilterValues].filter(
                      (value) => value !== option.tag
                    );
                handleValueChange(newValues, allOptionValues, storageKey);
              }}
              className={cn(
                'border-none rounded-none transition-colors dark:bg-black opacity-40 text-sm w-3 h-3 flex items-center justify-center data-[state=checked]:[&>span]:scale-[0.7]',
                'data-[state=checked]:text-white',
                sharedFilterValues.has(option.tag) &&
                  'dark:bg-gray-400 opacity-80 bg-red-700'
              )}
            />
            <Label
              htmlFor={`${title}-${option.tag}`}
              className={cn(
                'dark:text-gray-300 font-medium peer-disabled:cursor-not-allowed peer-disabled:opacity-70 text-sm flex items-center justify-center data-[state=checked]:[&>span]:scale-[0.7] ',
                !sharedFilterValues.has(option.tag) && 'dark:opacity-25'
              )}>
              {option.label}
            </Label>
          </div>
        ))}
      </div>
    </div>
  );
}
