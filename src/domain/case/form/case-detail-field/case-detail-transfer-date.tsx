import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Control } from 'react-hook-form';
import { CaseDetailFormSchema } from '../../schema/case-detail-form-schema';
interface CaseDetailTransferDateFieldProps {
  control: Control<CaseDetailFormSchema>;
  label?: string;
  disabled?: boolean;
}
export const CaseDetailTransferDateField = ({
  control,
  label = '작성일',
  disabled = true
}: CaseDetailTransferDateFieldProps) => {
  return (
    <FormField
      control={control}
      name='transferDate'
      render={({ field }) => (
        <FormItem className='space-y-0 grid grid-cols-[40px_auto] items-center w-full'>
          <FormLabel className='dark:text-gray-300'>{label}</FormLabel>
          <FormControl>
            <Input {...field} disabled={disabled}
              className='bg-[#252526] shadow-[inset_0px_2px_3px_#00000029,0px_0px_2px_#FFFFFF14] w-full dark:text-gray-300'
            />
          </FormControl>
          <FormMessage />
        </FormItem>
      )}
    />
  );
};
