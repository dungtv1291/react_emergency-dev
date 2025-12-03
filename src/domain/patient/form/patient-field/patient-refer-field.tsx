import { cn } from '@/lib/utils';
import { Asterisk } from 'lucide-react';
import { HTMLAttributes } from 'react';
import { FieldPath, FieldValues } from 'react-hook-form';
import { FormFieldProps } from '../../types/form-types';
import { PatientInputField } from './patient-input-field';
import { PatientReferralReasonField } from './patient-referralReason-field';
import { PatientTextareaField } from './patient-text-field';
export const PatientReferField = <T extends FieldValues>({
  control,
  className,
  disabled,
  isEditableTransferRequestPatient,
  ...props
}: FormFieldProps<T> &
  HTMLAttributes<HTMLDivElement> & {
    isEditableTransferRequestPatient?: boolean;
  }) => {
  return (
    <div
      className={cn('flex flex-col gap-4', '[&_label]:w-fit', className)}
      {...props}>
      <div className='flex gap-[50px] [&_input]:w-full [&_div[class="relative"]]:w-1/2'>
        <PatientInputField
          disabled={disabled}
          control={control}
          name={'symptoms' as FieldPath<T>}
          label='증상'
          inputFieldName='SYMPTOMS'
          endPoint='symptoms'
          className={cn(
            '[&_label]:mr-7',
            `${control._formState.errors.symptoms?.type === 'historyChange' ? '[&>input]:border-blue-500 [&>input]:!opacity-100' : ''} `
          )}
        />

        <PatientInputField
          disabled={disabled}
          control={control}
          name={'diagnosis' as FieldPath<T>}
          label='진단명'
          inputFieldName='DIAGNOSIS'
          endPoint='diagnosis'
          className={cn(
            '[&_label]:mr-[18px] pl-1 [&_input]:px-3',
            `${control._formState.errors.diagnosis?.type === 'historyChange' ? '[&>input]:border-blue-500 [&>input]:!opacity-100' : ''} `
          )}
        />
      </div>

      <div className='flex flex-col relative gap-3 [&_p]:text-[#c10000] [&_p]:font-semibold [&_p]:absolute [&_p]:left-[72px] [&_p]:top-2'>
        <PatientReferralReasonField
          control={control}
          name={'referralReason' as FieldPath<T>}
          label='의뢰사유'
          inputFieldName='REFERRAL_REASON'
          disabled={disabled || isEditableTransferRequestPatient}
          endPoint='referralReason'
          className={cn(
            '[&_textarea]:min-h-[70px] [&_textarea]:leading-1 [&_label]:mr-2 relative [&_label]:w-16 h-full',
            `${control._formState.errors.referralReason?.type === 'historyChange' ? '[&>textarea]:border-blue-500 [&>textarea]:!opacity-100' : ''} `
          )}
        />
        <Asterisk
          size={14}
          className='absolute left-12 top-[18px] text-[#c10000]'
        />
      </div>
      <div className='relative'>
        <PatientTextareaField
          control={control}
          disabled={disabled || isEditableTransferRequestPatient}
          name={'forwardingInfo' as FieldPath<T>}
          label='전달사항'
          inputFieldName='FORWARDING_INFO'
          endPoint='forwardingInfo'
          className='[&_label]:mr-2 [&_label]:w-16 h-full [&_textarea]:min-h-14 [&_.badge-text]:-top-1'
          textAreaClassName={cn(
            'disabled:opacity-50',
            `${control._formState.errors.forwardingInfo?.type === 'historyChange' ? 'border-blue-500 !opacity-100' : ''} `
          )}
        />
      </div>
    </div>
  );
};
