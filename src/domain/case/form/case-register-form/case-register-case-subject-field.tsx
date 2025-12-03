import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Control } from 'react-hook-form';
import { CaseRegisterSchema } from '../../schema/case-register-schema';

interface CaseRegisterCaseSubjectFieldProps {
  control: Control<CaseRegisterSchema>;
}

const maxLength = 30;

export const CaseRegisterCaseSubjectField = ({
  control
}: CaseRegisterCaseSubjectFieldProps) => {
  return (
    <FormField
      control={control}
      name='caseSubject'
      render={({ field, fieldState }) => {
        return (
          <FormItem className='grid grid-cols-[80px_auto] items-center space-y-0 w-full'>
            <FormLabel
              className={`whitespace-nowrap dark:text-gray-300 ${fieldState.error ? 'text-red-300' : ''}`}>
              제목
            </FormLabel>
            <FormControl>
              <Input
                {...field}
                placeholder='제목을 입력해주세요 (최대 30자)'
                maxLength={maxLength}
                className='bg-[#252526] shadow-[inset_0px_2px_3px_#00000029,0px_0px_2px_#FFFFFF14] w-full dark:text-gray-300'
              />
            </FormControl>
            <FormMessage
              className={`${fieldState.error ? 'text-red-500 whitespace-nowrap ml-[86px] pt-1' : ''}`}
            />
          </FormItem>
        );
      }}
    />
  );
};
