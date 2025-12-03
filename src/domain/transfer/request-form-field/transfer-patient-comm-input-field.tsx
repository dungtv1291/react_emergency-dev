import {
  FormControl,
  FormField,
  FormItem,
  FormLabel
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';
import { HTMLAttributes } from 'react';
import { Control, FieldValues, Path, useFormContext } from 'react-hook-form';
import { _InputTransferRequestPatientSchema } from '../schema/transfer-request-patient-form-schema';

interface TransferPatientCommInputFieldProps<
  T extends FieldValues = _InputTransferRequestPatientSchema
> {
  control: Control<T>;
  name: Extract<
    Path<T>,
    | `patientInfo.name`
    | `patientInfo.age`
    | `patientInfo.vitalSigns.sys`
    | `patientInfo.vitalSigns.dia`
    | `patientInfo.vitalSigns.heartRate`
    | `patientInfo.vitalSigns.breathRate`
    | `patientInfo.vitalSigns.oxygen`
    | `patientInfo.vitalSigns.temperature`
    | `patientInfo.vitalSigns.glucose`
  >;
  label?: string | React.ReactNode;
  placeholder?: string;
  disabled?: boolean;
  type?: string;
  pattern?: string;
}
export const TransferPatientCommInputField = ({
  control,
  name,
  label,
  placeholder,
  className,
  disabled,
  type,
  pattern,
  ...props
}: TransferPatientCommInputFieldProps & HTMLAttributes<HTMLInputElement>) => {
  const { watch } = useFormContext();
  // patientInfo.patientId값은 nullish 타입임 그런데 PatientSearchDataTable에서 환자검색 버튼 클릭 시 환자정보가 들어오면 patientInfo.patientId값이 들어옴 그렇게 되면 이름은 수정이 불가 하고 나머지 field는 수정 가능 하게 해야 하기 때문임
  const value = watch('patientInfo.patientId');
  const isDisabled = !!value && name === 'patientInfo.name';

  return (
    <FormField
      control={control}
      name={name}
      render={({ field, formState }) => {
        const requiredError = formState.errors.patientInfo?.name;
        const requiredErrorText = requiredError?.message;
        const isRequiredField = field.name === 'patientInfo.name';
        return (
          <FormItem className={cn('space-y-0', className)} {...props}>
            <FormLabel
              className={`${label ? 'dark:text-gray-300 hidden' : 'hidden'}`}>
              {label}
            </FormLabel>
            <FormControl>
              <Input
                {...field}
                type={type}
                placeholder={isRequiredField ? requiredErrorText : placeholder}
                className={cn(
                  'h-9 dark:bg-[#252526] dark:shadow-[inset_0px_2px_3px_#00000050,0px_0px_2px_#FFFFFF29] dark:data-[placeholder]:text-muted-foreground dark:text-gray-300',
                  isDisabled ? 'opacity-50' : '',
                  requiredError && isRequiredField && 'placeholder:text-red-500'
                )}
                disabled={isDisabled}
              />
            </FormControl>
          </FormItem>
        );
      }}
    />
  );
};
