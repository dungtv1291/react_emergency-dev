import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Control, useFormContext } from 'react-hook-form';
import { CaseDetailFormSchema } from '../../schema/case-detail-form-schema';

interface CaseDetailWriterFieldProps {
  control: Control<CaseDetailFormSchema>;
  label?: string;
  disabled?: boolean;
}
export const CaseDetailWriterField = ({
  control,
  label = '작성자',
  disabled = true
}: CaseDetailWriterFieldProps) => {
  const { getValues } = useFormContext<CaseDetailFormSchema>();
  const writerGroup = getValues('writerGroupName');
  return (
    <FormField
      control={control}
      name='writerName'
      render={({ field }) => {
        const value = writerGroup
          ? `${writerGroup} ${field.value}`
          : field.value;
        return (
          <FormItem className='space-y-0 grid grid-cols-[40px_auto] items-center'>
            <FormLabel className='dark:text-gray-300'>{label}</FormLabel>
            <FormControl>
              <Input {...field} value={value} disabled={disabled} className='dark:text-gray-300 bg-[#252526] shadow-[inset_0px_2px_3px_#00000029,0px_0px_2px_#FFFFFF14] w-[310px]' />
            </FormControl>
            <FormMessage />
          </FormItem>
        );
      }}
    />
  );
};
