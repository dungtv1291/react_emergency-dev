import { Button } from '@/components/ui/button';
import {
  FormControl,
  FormItem,
  FormLabel,
  FormMessage
} from '@/components/ui/form';
import { Select, SelectItem, SelectContent, SelectTrigger, SelectValue } from '@/components/ui/select';
import { ResponseGlobalCommListSchema } from '@/global-schema/global-comm-list/globalcomm-list-schema';
import { cn } from '@/lib/utils';
import { LoaderCircle } from 'lucide-react';

interface JobCodeSelectionFieldProps {
  value: string;
  onChange: (value: string) => void;
  options: ResponseGlobalCommListSchema;
  isLoading: boolean;
  isError: boolean;
  refetch: () => void;
  label?: string;
  error?: string;
  placeholder?: string;
  disabled?: boolean;
}

export const JobCodeSelectionField = ({
  value,
  onChange,
  options,
  isLoading,
  isError,
  refetch,
  label = '직종',
  error,
  placeholder = '직종 선택',
  disabled = false
}: JobCodeSelectionFieldProps) => {
  if (isLoading)
    return (
      <div className='flex justify-center items-center'>
        <LoaderCircle className='h-4 w-4 animate-spin' />
      </div>
    );
  if (isError)
    return (
      <div className='flex justify-center items-center'>
        <Button onClick={refetch}>다시 시도</Button>
      </div>
    );
  return (
    <FormItem>
      <FormLabel className={cn(error && 'text-red-600')}>
        {label}
      </FormLabel>
      <Select
        disabled={disabled}
        onOpenChange={() => {}}
        onValueChange={onChange}
        value={value}>
        <FormControl>
          <SelectTrigger
            className={cn(
             'dark:bg-[#2e2e2f] dark:shadow-[inset_0px_2px_3px_#00000029,0px_0px_3px_#FFFFFF14]',
            'dark:data-[state=open]:border-stone-50',
            'select-trigger' /* 클랙스추가 */,
            'w-full h-9',
            'dark:text-[#969696]',
            'dark:data-[placeholder]:text-muted-foreground dark:text-gray-300',
            )}>
            <SelectValue placeholder={placeholder} />
          </SelectTrigger>
        </FormControl>

        <SelectContent>
          {options.map((option) => (
            <SelectItem key={option.id} value={option.id.toString()}>
              {option.detailCodeName}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      {error && (
        <FormMessage className='text-red-600'>
          {error}
        </FormMessage>
      )}
    </FormItem>
  );
};
