import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { cn } from '@/lib/utils';
interface CheckboxItemProps {
  id: string;
  isChecked: boolean;
  onChange: (checked: boolean, value: string) => void;
  label: string;
  isLast?: boolean;
}
export const DataTableUniqueFilterItem = ({
  id,
  isChecked,
  onChange,
  label,
  isLast
}: CheckboxItemProps) => {
  return (
    <span className='flex items-center space-x-1 relative'>
      <Checkbox
        id={id}
        checked={isChecked}
        onCheckedChange={(checked) => onChange(!!checked, id)}
        className={cn(
          'w-3 h-3 border-none rounded-none',
          'data-[state=checked]:text-white',
          'data-[state=checked]:bg-gray-400',
          'data-[state=checked]:opacity-100',
          'data-[state=checked]:[&>span]:scale-[0.7]',
          'bg-[rgba(0,0,0,0.3)]',
          'flex items-center justify-center',

          !isLast &&
          'before:content-[""] before:absolute before:-right-[6px] before:top-1/2 before:translate-y-[-50%] before:w-[1px] before:h-3 before:bg-[#807f7f]'
        )}
      />
      <Label
        htmlFor={id}
        className={cn(
          'text-sm transition-opacity duration-200',
          'flex items-center justify-center',
          'dark:text-[#D1D5DB]',
          isChecked ? 'opacity-100' : 'opacity-40'
        )}>
        {label}
      </Label>
    </span>
  );
};
