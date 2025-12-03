import { FieldPath, FieldValues } from 'react-hook-form';
import { FormFieldWithGlobalState } from '../../types/form-types';

import { cn } from '@/lib/utils';
import { HTMLAttributes } from 'react';
import { PatientCommSelectField } from './patient-comm-select-field';
import { PatientMemoField } from './patient-memo-field';
import { PatientVitalSignsField } from './patient-vitalSigns-field';

export const PatientStatusField = <T extends FieldValues>({
  control,
  globalState,
  className,
  disabled,
  ...props
}: FormFieldWithGlobalState<T> & HTMLAttributes<HTMLDivElement>) => {
  return (
    <div className={cn(className)} {...props}>
      <PatientVitalSignsField
        disabled={disabled}
        control={control}
        aria-label='활력징후'
        className={cn(
          `${control._formState.errors.vitalSigns?.type === 'historyChange' ? '[&_input]:!border-solid [&_input]:border-blue-500 [&_input]:!opacity-100' : ''} `
        )}
      />
      <div className='[&_label]:w-fit whitespace-nowrap pb-3 w-full [&_button]:w-[150px]'>
        <PatientCommSelectField
          disabled={disabled}
          control={control}
          aria-label='의식상태'
          name={'consciousnessCodeId' as FieldPath<T>}
          options={globalState.get('consciousness')?.data ?? []}
          label='의식상태'
          endPoint='consciousnessCode'
          inputFieldName='CONSCIOUSNESS_CODE_ID'
          className={cn(
            '[&>div]:gap-2 [&_label]:mr-[2px]',
            `${control._formState.errors.consciousnessCodeId?.type === 'historyChange' ? '[&>button[role="combobox"]]:border-blue-500 [&>button[role="combobox"]]:!opacity-100' : ''} `
          )}
          badgeClassName='-top-3'
        />
      </div>
      <div className='flex gap-10'>
        <span className='whitespace-nowrap dark:text-gray-300 text-sm'>
          메모
        </span>
        <PatientMemoField
          disabled={disabled}
          aria-label='메모'
          control={control}
          options={globalState.get('memo')?.data ?? []}
          className={cn(
            'w-full [&_button]:w-[150px]',
            `${control._formState.errors.memoCodeId?.type === 'historyChange' ? '[&_button[role="combobox"]]:!border-solid [&_button[role="combobox"]]:border-blue-500 [&_button[role="combobox"]]:!opacity-100' : ''} `,
            `${control._formState.errors.memo?.type === 'historyChange' ? '[&>textarea]:border-blue-500 [&>textarea]:!opacity-100' : ''} `
          )}
          badgeClassName='-top-4 left-[-64px]'
        />
      </div>
    </div>
  );
};
