// import { Checkbox } from '@/components/ui/checkbox';
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage
} from '@/components/ui/form';
import { Switch } from '@/components/ui/switch';
import {
  clearShareUpdatedPatient,
  useShareUpdatedPatient
} from '@/domain/patient/state/store/use-share-updated-patient';
import { PatientInputFieldId } from '@/global-state/types/global-realtime-store-type';
import { cn } from '@/lib/utils';
import { CheckboxProps } from '@radix-ui/react-checkbox';
import React, { HTMLAttributes } from 'react';
import { FieldValues, useFormContext } from 'react-hook-form';
import { FormInputFieldProps } from '../../types/form-types';
interface ReferredPatientCheckboxFieldProps {
  inputFieldName: PatientInputFieldId;
}
export const ReferredPatientCheckboxField = <T extends FieldValues>({
  control,
  disabled = false,
  className,
  name,
  inputFieldName,
  key,
  label,
  ...props
}: FormInputFieldProps<T> &
  HTMLAttributes<HTMLDivElement> &
  CheckboxProps &
  ReferredPatientCheckboxFieldProps) => {
  const { getValues, setValue } = useFormContext();
  const patientId = getValues('id');
  const updatedPatient = useShareUpdatedPatient((state) =>
    state.updates.get(inputFieldName)?.get(patientId)
  );

  React.useEffect(() => {
    if (!patientId || !updatedPatient) return;
    const { [name]: fieldValue } = updatedPatient as FieldValues;

    setValue(name, fieldValue);
    clearShareUpdatedPatient(inputFieldName, patientId);
  }, [updatedPatient, patientId]);

  return (
    <FormField
      control={control}
      name={name}
      render={({ field }) => {
        return (
          <FormItem {...props} className={cn(className)}>
            <FormLabel className='dark:text-gray-300 w-14'>{label}</FormLabel>
            <FormControl>
              {/* <Checkbox disabled={disabled} {...field} checked={field.value} /> */}
              <div className='flex items-center !gap-3 px-3 text-[14px]'>
                <label className='flex items-center gap-2'>
                  <span className='text-[#F0F0F0]'>접촉</span>
                  <Switch
                    disabled={disabled}
                    className={cn(
                      '[&:has([data-state=checked])>span]:bg-[#C10000]',
                      'data-[state=checked]:bg-[#BBBBBB] disabled:opacity-100'
                    )}
                    checked={field.value}
                    onCheckedChange={field.onChange}
                  />
                </label>
                <label className='flex items-center gap-2'>
                  <span className='text-[#F0F0F0]'>비말</span>
                  <Switch
                    disabled={disabled}
                    className={cn(
                      '[&:has([data-state=checked])>span]:bg-[#C10000]',
                      'data-[state=checked]:bg-[#BBBBBB] disabled:opacity-100'
                    )}
                    checked={field.value}
                    onCheckedChange={field.onChange}
                  />
                </label>
                <label className='flex items-center gap-2'>
                  <span className='text-[#F0F0F0]'>CRE</span>
                  <Switch
                    disabled={disabled}
                    className={cn(
                      '[&:has([data-state=checked])>span]:bg-[#C10000]',
                      'data-[state=checked]:bg-[#BBBBBB] disabled:opacity-100'
                    )}
                    checked={field.value}
                    onCheckedChange={field.onChange}
                  />
                </label>
                <label className='flex items-center gap-2'>
                  <span className='text-[#F0F0F0]'>기타</span>
                  <Switch
                    disabled={disabled}
                    className={cn(
                      '[&:has([data-state=checked])>span]:bg-[#C10000]',
                      'data-[state=checked]:bg-[#BBBBBB] disabled:opacity-100'
                    )}
                    checked={field.value}
                    onCheckedChange={field.onChange}
                  />
                </label>
              </div>
            </FormControl>
            <FormMessage />
          </FormItem>
        );
      }}
    />
  );
};
