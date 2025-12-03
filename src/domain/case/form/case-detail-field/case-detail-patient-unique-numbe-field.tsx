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
interface CaseDetailPatientUniqueNumberFieldProps {
  control: Control<CaseDetailFormSchema>;
  label?: string;
  disabled?: boolean;
}
export const CaseDetailPatientUniqueNumberField = ({
  control,
  label = '환자 구급번호', // prmd가 보내준 환자 구급번호
  disabled
}: CaseDetailPatientUniqueNumberFieldProps) => {
  return (
    <FormField
      control={control}
      name='patientUniqueNumber'
      render={({ field }) => (
        <FormItem className='space-y-0 grid grid-cols-[90px_auto] items-center'>
          <FormLabel className='dark:text-gray-300'>{label}</FormLabel>
          <FormControl>
            <Input {...field} disabled={disabled} className='bg-[#252526] dark:text-gray-300 shadow-[inset_0px_2px_3px_#00000029,0px_0px_2px_#FFFFFF14]' />
          </FormControl>
          <FormMessage />
        </FormItem>
      )}
    />
  );
};
