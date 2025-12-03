import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage
} from '@/components/ui/form';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select';
import { REPLACE_EMPTY } from '@/domain/patient/schema/patient-input-field-schema';
import { ResponseGlobalCommListSchema } from '@/global-schema/global-comm-list/globalcomm-list-schema';
import { HTMLAttributes } from 'react';
import { Control, FieldValues, Path } from 'react-hook-form';
import { _InputTransferRequestPatientSchema } from '../schema/transfer-request-patient-form-schema';

interface TransferPatientCommSelectFieldProps<
  T extends FieldValues = _InputTransferRequestPatientSchema
> {
  control: Control<T>;
  options: ResponseGlobalCommListSchema;
  name: Extract<
    Path<T>,
    | `patientInfo.genderCodeId`
    | `patientInfo.severityCodeId`
    | `patientInfo.consciousnessCodeId`
  >;

  label?: string | React.ReactNode;
  placeholder?: string;
  disabled?: boolean;
}

export const TransferPatientCommSelectField = ({
  control,
  options,
  name,
  label,
  placeholder,
  className,
  disabled,
  ...props
}: TransferPatientCommSelectFieldProps & HTMLAttributes<HTMLInputElement>) => {
  return (
    <FormField
      control={control}
      name={name}
      render={({ field }) => (
        <FormItem className={className} {...props}>
          <FormLabel
            className={`${label ? 'dark:text-gray-300 hidden' : 'hidden'} w-20`}>
            {label}
          </FormLabel>
          <Select
            onValueChange={field.onChange}
            value={field.value}
            disabled={disabled}>
            <FormControl>
              <SelectTrigger className='dark:bg-[#252526] dark:shadow-[inset_0px_2px_3px_#00000029,0px_0px_2px_#FFFFFF14] h-9 dark:data-[placeholder]:text-muted-foreground dark:text-gray-300'>
                <SelectValue placeholder={placeholder} />
              </SelectTrigger>
            </FormControl>
            <SelectContent>
              <SelectItem key={'empty'} value={REPLACE_EMPTY.REPLACE_VALUE}>
                {REPLACE_EMPTY.REPLACE_LABEL}
              </SelectItem>
              {options?.map((option) => (
                <SelectItem key={option.id} value={option.id.toString()}>
                  {option.detailCodeName}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <FormMessage />
        </FormItem>
      )}
    />
  );
};
