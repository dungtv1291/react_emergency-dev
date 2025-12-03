import {
  FormControl,
  FormField,
  FormItem,
  FormLabel
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import {
  clearShareUpdatedPatient,
  useShareUpdatedPatient
} from '@/domain/patient/state/store/use-share-updated-patient';
import { cn } from '@/lib/utils';
import React, { HTMLAttributes } from 'react';
import { FieldPath, FieldValues, useFormContext } from 'react-hook-form';
import { FormInputFieldProps } from '../../types/form-types';

export const PatientPatientInfoField = <T extends FieldValues>({
  control,
  disabled = false,
  label,
  placeholder,
  className,
  ...props
}: FormInputFieldProps<T> & HTMLAttributes<HTMLInputElement>) => {
  const { getValues, setValue } = useFormContext();
  const patientId = getValues('id') as string | undefined;

  const updatedPatientName = useShareUpdatedPatient((state) =>
    state.updates.get('NAME')?.get(patientId ?? '')
  );
  const updatedPatientAge = useShareUpdatedPatient((state) =>
    state.updates.get('AGE')?.get(patientId ?? '')
  );

  const updatedPatientGenderCodeNm = useShareUpdatedPatient((state) =>
    state.updates.get('GENDER_CODE_ID')?.get(patientId ?? '')
  );
  React.useEffect(() => {
    if (!patientId) return;
    if (updatedPatientName) {
      setValue('patientInfo.name', updatedPatientName.name ?? '');
      clearShareUpdatedPatient('NAME', patientId);
    }

    if (updatedPatientAge) {
      setValue('patientInfo.age', updatedPatientAge.age ?? '');
      clearShareUpdatedPatient('AGE', patientId);
    }

    if (updatedPatientGenderCodeNm) {
      setValue(
        'patientInfo.genderCodeNm',
        updatedPatientGenderCodeNm.genderCodeNm ?? ''
      );
      clearShareUpdatedPatient('GENDER_CODE_ID', patientId);
    }
  }, [updatedPatientName, updatedPatientAge, updatedPatientGenderCodeNm]);

  return (
    <FormField
      control={control}
      name={'patientInfo' as FieldPath<T>}
      render={({ field }) => {
        const { name, age, genderCodeNm } = field.value as {
          name: string;
          age: string;
          genderCodeNm: string;
        };
        return (
          <FormItem
            className={cn(
              'flex w-full  items-center space-y-0 gap-[14px] pb-4',
              'dark:border-b-[#706f6f] border-b',

              className
            )}
            {...props}>
            <FormLabel
              className={`${label ? '' : 'hidden'} dark:text-gray-300`}>
              {label}
            </FormLabel>
            <FormControl>
              <Input
                {...field}
                disabled={disabled}
                className={cn(
                  'bg-transparent font-bold',
                  'dark:text-gray-300',
                  disabled ? 'pointer-events-none outline-none border-none' : ''
                )}
                value={`${name ?? ''}${age?.length > 0 || genderCodeNm?.length > 0 ? ` \n(${[age?.trim() && `${age.trim()}`, genderCodeNm?.trim()].filter(Boolean).join(', ')})` : ''}`}
                placeholder={placeholder}
              />
            </FormControl>
          </FormItem>
        );
      }}
    />
  );
};
