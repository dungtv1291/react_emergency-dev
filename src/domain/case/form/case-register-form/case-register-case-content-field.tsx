import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage
} from '@/components/ui/form';
import { Textarea } from '@/components/ui/textarea';
import { Control } from 'react-hook-form';
import { CaseRegisterSchema } from '../../schema/case-register-schema';
interface CaseRegisterCaseContentFieldProps {
  control: Control<CaseRegisterSchema>;
}
export const CaseRegisterCaseContentField = ({
  control
}: CaseRegisterCaseContentFieldProps) => {
  return (
    <FormField
      control={control}
      name='caseContent'
      render={({ field, fieldState }) => (
        <FormItem className='space-y-0 grid grid-cols-[90px_auto] items-center'>
          <FormLabel
            className={`whitespace-nowrap dark:text-gray-300 ${fieldState.error ? 'text-red-500' : ''}`}>
            사례내용
          </FormLabel>
          <FormControl>
            <Textarea
              {...field}
              placeholder='사례내용을 입력해주세요.'
              className='resize-none bg-[#252526] shadow-[inset_0px_2px_3px_#00000029,0px_0px_2px_#FFFFFF14] h-32 dark:text-gray-300'
            />
          </FormControl>
          <FormMessage
            className={`${fieldState.error ? 'text-red-500 whitespace-nowrap ml-24 pt-1' : ''}`}
          />
        </FormItem>
      )}
    />
  );
};
