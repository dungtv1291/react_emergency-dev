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

interface CaseDetailCaseOpinionFieldProps {
  control: Control<CaseDetailFormSchema>;
  label?: string;
  disabled?: boolean;
}
export const CaseDetailCaseOpinionField = ({
  control,
  label = '사례 의견',
  disabled
}: CaseDetailCaseOpinionFieldProps) => {
  return (
    <FormField
      control={control}
      name='caseOpinion'
      render={({ field }) => (
        <FormItem className='space-y-0 grid grid-cols-[90px_auto] items-center'>
          <FormLabel className='dark:text-gray-300'>{label}</FormLabel>
          <FormControl>
            <Textarea
              className='resize-none bg-[#252526] shadow-[inset_0px_2px_3px_#00000029,0px_0px_2px_#FFFFFF14] h-24 dark:text-gray-300'
              {...field} disabled={disabled} />
          </FormControl>
          <FormMessage />
        </FormItem>
      )}
    />
  );
};
