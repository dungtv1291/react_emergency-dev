import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage
} from '@/components/ui/form';
import { Textarea } from '@/components/ui/textarea';
import {
  clearShareUpdatedPatient,
  useShareUpdatedPatient
} from '@/domain/patient/state/store/use-share-updated-patient';
import { PatientInputFieldId } from '@/global-state/types/global-realtime-store-type';
import { cn } from '@/lib/utils';
import React, { HTMLAttributes } from 'react';
import { FieldValues, useFormContext } from 'react-hook-form';
import { FormInputFieldProps } from '../../types/form-types';

interface ReferredPatientTextareaFieldProps {
  transform?: (val: string | null) => string | undefined;
  inputFieldName: PatientInputFieldId;
}
type TextAreaClassProps = {
  textAreaClassName?: string;
};
export const ReferredPatientTextareaField = <T extends FieldValues>({
  control,
  name,
  label,
  disabled,
  inputFieldName,
  textAreaClassName,
  className,
  transform,
  ...props
}: FormInputFieldProps<T> &
  HTMLAttributes<HTMLDivElement> &
  ReferredPatientTextareaFieldProps &
  TextAreaClassProps) => {
  const { getValues, setValue } = useFormContext();
  const patientId = getValues('id');
  const updatedPatient = useShareUpdatedPatient((state) =>
    state.updates.get(inputFieldName)?.get(patientId)
  );
  React.useEffect(() => {
    if (!patientId || !updatedPatient) return;
    const { [name]: fieldValue } = updatedPatient as FieldValues;
    const displayText = transform ? transform(fieldValue) : fieldValue;

    setValue(name, displayText);
    clearShareUpdatedPatient(inputFieldName, patientId);
  }, [updatedPatient, patientId]);
  return (
    <FormField
      control={control}
      name={name}
      disabled={disabled}
      render={({ field }) => {
        // Auto-resize logic
        const textareaRef = React.useRef<HTMLTextAreaElement>(null);
        React.useEffect(() => {
          if (textareaRef.current) {
            textareaRef.current.style.height = 'auto';
            textareaRef.current.style.height = textareaRef.current.scrollHeight + 'px';
          }
        }, [field.value]);
        return (
          <FormItem
            {...props}
            className={cn('flex space-y-0 items-start', 'w-full', className)}>
            <FormLabel
              className={`${label ? '' : 'hidden'} dark:text-gray-300 mt-1`}>
              {label}
            </FormLabel>
            <FormControl>
              <Textarea
                disabled={disabled}
                {...field}
                value={field.value ?? ''}
                readOnly
                ref={textareaRef}
                className={cn(
                  'bg-transparent min-h-0 font-bold h-fit max-h-[74px]',
                  'dark:text-gray-300',
                  disabled ? 'outline-none border-none' : '',
                  textAreaClassName
                )}
                // onInput for auto-resize if user ever enables editing
                onInput={e => {
                  const target = e.currentTarget;
                  target.style.height = 'auto';
                  target.style.height = target.scrollHeight + 'px';
                }}
              />
            </FormControl>
            <FormMessage />
          </FormItem>
        );
      }}
    />
  );
};
