import { cn } from '@/lib/utils';
import { HTMLAttributes } from 'react';
import { FieldPath, FieldValues } from 'react-hook-form';
import { FormFieldWithGlobalState } from '../../types/form-types';

import { PatientBedField } from './patient-bed-field';
import { PatientCommSelectField } from './patient-comm-select-field';
import { PatientDepartmentField } from './patient-department-field';
import { PatientIsolationNeededField } from './patient-isolationNeeded-field';
import { FormGlobalRevivalsField } from './patient-revivals-field';

export const PatientAdditionalField = <T extends FieldValues>({
  control,
  globalState,
  disabled,
  className,
  isBedRegister,
  ...props
}: FormFieldWithGlobalState<T> &
  HTMLAttributes<HTMLDivElement> & { isBedRegister?: boolean }) => {
  return (
    <div
      className={cn(
        'relative md:before:absolute md:before:top-2 md:before:bottom-0 md:before:left-[-22px] md:before:w-[1px] md:before:bg-[#706f6f] ml-[2px]',
        className
      )}
      {...props}>
      <div className='flex justify-between [&_label]:w-fit gap-3 dark:text-gray-300 [&_div]:gap-3'>
        <PatientCommSelectField
          disabled={disabled}
          control={control}
          label='의뢰분류'
          name={'referCodeId' as FieldPath<T>}
          inputFieldName='REFER_CODE_ID'
          options={globalState.get('refer')?.data ?? []}
          endPoint='referCode'
          className={cn(
            '[&_label]:pr-1.5 [&_button]:w-28',
            `${control._formState.errors.referCodeId?.type === 'historyChange' ? '[&>button[role="combobox"]]:border-blue-500 [&>button[role="combobox"]]:!opacity-100' : ''} `
          )}
          badgeClassName='-top-3'
        />

        <PatientCommSelectField
          disabled={disabled}
          control={control}
          label='위치분류'
          name={'locationCodeId' as FieldPath<T>}
          options={globalState.get('location')?.data ?? []}
          inputFieldName='LOCATION_CODE_ID'
          endPoint='locationCode'
          className={cn(
            '[&_label]:w-20 [&_label]:mr-6',
            `${control._formState.errors.locationCodeId?.type === 'historyChange' ? '[&>button[role="combobox"]]:border-blue-500 [&>button[role="combobox"]]:!opacity-100' : ''} `
          )}
          badgeClassName='-top-3'
        />
      </div>
      <div className='flex justify-between gap-3 dark:text-gray-300'>
        <div
          className={cn(
            'w-full',
            '[&_label]:w-fit [&_label]:mr-[2px] [&_input]:w-28',
            isBedRegister && 'pointer-events-none'
          )}
          id='bedId-field'>
          <PatientBedField
            disabled={disabled}
            control={control}
            label='병상번호'
          />
        </div>

        <div className='w-full [&_label]:w-14 flex pt-1 [&_div]:gap-0'>
          <PatientCommSelectField
            disabled={disabled}
            control={control}
            label={
              <div className='inline-flex'>
                <span className='dark:text-gray-300'>
                  중증도
                  <span className='text-[10px] dark:text-gray-300'>(KTAS)</span>
                </span>
              </div>
            }
            name={'severityCodeId' as FieldPath<T>}
            options={globalState.get('severity')?.data ?? []}
            inputFieldName='SEVERITY_CODE_ID'
            endPoint='severityCode'
            className={cn(
              `${control._formState.errors.severityCodeId?.type === 'historyChange' ? '[&>button[role="combobox"]]:border-blue-500 [&>button[role="combobox"]]:!opacity-100' : ''} `
            )}
            badgeClassName='-top-3'
          />
        </div>
      </div>

      <div className='flex w-full pb-2 [&_label]:w-16 [&_label]:mr-[2px]'>
        <PatientDepartmentField
          disabled={disabled}
          control={control}
          label='진료과'
          aria-label='진료과'
          options={globalState.get('department')?.data ?? []}
          placeholder='정신건강의학과'
          className={cn(
            `${control._formState.errors.departmentId?.type === 'historyChange' ? '[&>button[role="combobox"]]:border-blue-500 [&>button[role="combobox"]]:!opacity-100' : ''} `
          )}
        />
      </div>
      <div className='w-full dark:text-gray-300 my-2'>
        <PatientIsolationNeededField control={control} disabled={disabled} />
      </div>
      <div className='w-full pb-4'>
        <FormGlobalRevivalsField
          disabled={disabled}
          control={control}
          name={'revivals' as FieldPath<T>}
          label='소생여부'
        />
      </div>
    </div>
  );
};
