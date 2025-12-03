import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { FieldPath, FieldValues } from 'react-hook-form';
import { FormTimeStampFieldProps } from '../../types/form-types';
interface FormTimeStampLabelProps {
  dateLabel?: string;
  timeLabel?: string;
}

export const FormGlobalTimeStampField = <T extends FieldValues>({
  control,
  disabled = true,
  dateLabel = '날짜',
  timeLabel = '시간'
}: FormTimeStampFieldProps<T> & FormTimeStampLabelProps) => {
  return (
    // 인적사항 날짜,시간
    <div className='grid grid-cols-2 py-1'>
      <FormField
        name={'referrerDt.date' as FieldPath<T>}
        disabled={disabled}
        control={control}
        render={({ field }) => {
          return (
            <FormItem className='flex items-center gap-[26px] space-y-0'>
              <FormLabel className='whitespace-nowrap dark:text-gray-300'>
                {dateLabel}
              </FormLabel>
              <FormControl>
                <Input
                  readOnly={true}
                  className='pointer-events-none outline-none border-none dark:text-gray-300 text-sm font-bold disabled:opacity-100 bg-transparent'
                  value={field.value}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          );
        }}
      />
      <FormField
        control={control}
        disabled={disabled}
        name={'referrerDt.time' as FieldPath<T>}
        render={({ field }) => {
          return (
            <FormItem className='flex items-center gap-8 space-y-0 ml-[26px]'>
              <FormLabel className='whitespace-nowrap dark:text-gray-300'>
                {timeLabel}
              </FormLabel>
              <FormControl>
                <Input
                  readOnly={true}
                  className='pointer-events-none outline-none border-none dark:text-gray-300 font-bold text-sm bg-transparent disabled:opacity-100'
                  value={field.value}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          );
        }}
      />
    </div>
  );
};
