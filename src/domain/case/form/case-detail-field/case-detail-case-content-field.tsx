import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage
} from '@/components/ui/form';
import { Textarea } from '@/components/ui/textarea';
import { Control } from 'react-hook-form';
import { CaseDetailFormSchema } from '../../schema/case-detail-form-schema';
interface CaseDetailCaseContentFieldProps {
  control: Control<CaseDetailFormSchema>;
  label?: string;
  disabled?: boolean;
}
export const CaseDetailCaseContentField = ({
  control,
  label = '사례내용',
  disabled
}: CaseDetailCaseContentFieldProps) => {
  return (
    <FormField
      control={control}
      name='caseContent'
      render={({ field, fieldState }) => (
        <FormItem className='space-y-0 grid grid-cols-[90px_auto] items-center'>
          <FormLabel
            className={`whitespace-nowrap  dark:text-gray-300 ${fieldState.error ? 'text-red-500' : ''}`}>
            {label}
          </FormLabel>
          <FormControl>
            <Textarea
              className='resize-none bg-[#252526] shadow-[inset_0px_2px_3px_#00000029,0px_0px_2px_#FFFFFF14] h-28 dark:text-gray-300'
              {...field} disabled={disabled} />
          </FormControl>
          <FormMessage
            className={`${fieldState.error ? 'text-red-500' : ''}`}
          />
        </FormItem>
      )}
    />
  );
};
