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

interface CaseDetailCaseSubjectFieldProps {
  control: Control<CaseDetailFormSchema>;
  label?: string;
  disabled?: boolean;
}

const maxLength = 30;

export const CaseDetailCaseSubjectField = ({
  control,
  label = '제목',
  disabled
}: CaseDetailCaseSubjectFieldProps) => {
  return (
    <FormField
      control={control}
      name='caseSubject'
      render={({ field, fieldState }) => (
        <FormItem className='grid grid-cols-[90px_auto] items-center space-y-0 w-full'>
          <FormLabel
            className={`whitespace-nowrap dark:text-gray-300 ${fieldState.error ? 'text-red-500' : ''}`}>
            {label}
          </FormLabel>
          <FormControl>
            <Input
              {...field}
              disabled={disabled}
              maxLength={maxLength}
              className='bg-[#252526] shadow-[inset_0px_2px_3px_#00000029,0px_0px_2px_#FFFFFF14] w-full' />
          </FormControl>
          <FormMessage
            className={`${fieldState.error ? 'text-red-500' : ''}`}
          />
        </FormItem>
      )}
    />
  );
};
