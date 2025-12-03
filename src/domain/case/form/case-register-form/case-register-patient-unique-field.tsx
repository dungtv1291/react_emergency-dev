import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Control } from 'react-hook-form';
import { CASE_MAIN_CASE_TYPE } from '../../const/const-case-main';
import { CaseRegisterSchema } from '../../schema/case-register-schema';
interface CaseRegisterPatientUniqueFieldProps {
  control: Control<CaseRegisterSchema>;
  caseType: CASE_MAIN_CASE_TYPE.HOSPITAL | CASE_MAIN_CASE_TYPE.PRMD;
}
export const CaseRegisterPatientUniqueField = ({
  control,
  caseType
}: CaseRegisterPatientUniqueFieldProps) => {
  return (
    <FormField
      control={control}
      name='patientUniqueNumber'
      render={({ field, fieldState }) => {
        return (
          <FormItem className='grid grid-cols-[90px_auto] items-center space-y-0 w-full'>
            <FormLabel
              className={`whitespace-nowrap dark:text-gray-300 ${fieldState.error ? 'text-red-500' : ''}`}>
              {caseType === CASE_MAIN_CASE_TYPE.HOSPITAL
                ? '환자 등록번호'
                : '환자 구급번호'}
            </FormLabel>
            <FormControl>
              <Input
                className='bg-[#252526] shadow-[inset_0px_2px_3px_#00000029,0px_0px_2px_#FFFFFF14] w-full dark:text-gray-300'
                type='text'
                placeholder={
                  caseType === CASE_MAIN_CASE_TYPE.HOSPITAL
                    ? '환자 등록번호를 입력해주세요.'
                    : '환자 구급번호를 입력해주세요.'
                }
                {...field}
              />
            </FormControl>
            <FormMessage
              className={`${fieldState.error ? 'text-red-500 whitespace-nowrap ml-24 pt-1' : ''}`}
            />
          </FormItem>
        );
      }}
    />
  );
};
