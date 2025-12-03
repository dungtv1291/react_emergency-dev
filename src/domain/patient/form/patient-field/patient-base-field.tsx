import { HTMLAttributes } from 'react';
import { FieldPath, FieldValues } from 'react-hook-form';
import { FormFieldWithGlobalState } from '../../types/form-types';

import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';
import { ResolveCreatePatientShema } from '../../schema/form-register-patient-schema';
import { PatientCommSelectField } from './patient-comm-select-field';
import { PatientInputField } from './patient-input-field';
import { PatientReferrerFields } from './patient-referrer-fields/patient-referrer-field';

/**
 *
 * @todo useEffect custom hook으로 빼기
 * @returns
 */
export const PatientBaseField = <
  T extends FieldValues = ResolveCreatePatientShema
>({
  control,
  globalState,
  disabled,
  className,
  onFocus,
  onBlur,
  ...props
}: FormFieldWithGlobalState<T> & HTMLAttributes<HTMLDivElement>) => {
  const isShowButtonTransfer =
    control._defaultValues.referrerId?.startsWith('119_');

  return (
    <div className={cn(className)} {...props}>
      {/* 기존 FormGlobalTimeStampField사용 하면, 환자 등록 시 시간이 string값으로 변환이 안됨, {data:undefined, time:undefined} 값으로 변환됨 , 따라서 아래와 같이 컴포넌트가 아닌 나열 형식으로 하면 string값으로 반환됨 
      @todo 나중에 디버깅 추적 */}
      <div className='grid grid-cols-2 py-2 dark:text-gray-300'>
        <FormField
          name={'referrerDt.date' as FieldPath<T>}
          disabled={disabled}
          control={control}
          render={({ field }) => {
            return (
              <FormItem className='flex items-center gap-7 space-y-0'>
                <FormLabel className='whitespace-nowrap dark:text-gray-300'>
                  날짜
                </FormLabel>
                <FormControl>
                  <Input
                    readOnly={true}
                    className='pointer-events-none outline-none border-none dark:text-gray-300 text-sm font-bold disabled:opacity-100 bg-transparent'
                    value={field.value}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            );
          }}
        />
        <FormField
          control={control}
          disabled={disabled}
          name={'referrerDt.time' as FieldPath<T>}
          render={({ field }) => {
            return (
              <FormItem className='flex items-center gap-8 space-y-0 ml-[26px]'>
                <FormLabel className='whitespace-nowrap mr-[2px] dark:text-gray-300'>
                  시간
                </FormLabel>
                <FormControl>
                  <Input
                    readOnly={true}
                    className='pointer-events-none outline-none border-none dark:text-gray-300 font-bold text-sm bg-transparent disabled:opacity-100'
                    value={field.value}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            );
          }}
        />
      </div>

      <div className='grid grid-cols-[repeat(auto-fill,minmax(350px,1fr))]'>
        <div className='flex flex-col justify-between w-[400px] md:pb-0 pb-3'>
          <PatientReferrerFields
            disabled={isShowButtonTransfer || disabled}
            globalState={globalState}
            control={control}
          />
        </div>
        <div
          className='grid grid-cols-2 space-y-0 gap-3 md:ml-[26px]
        relative md:before:absolute md:before:top-0 md:before:bottom-0 md:before:left-[-22px] md:before:w-[1px] md:before:bg-[#706f6f] [&_div]:dark:text-gray-300 [&_label]:dark:text-gray-300
      '>
          <div className='justify-between flex flex-col [&_label]:whitespace-nowrap gap-2 items-center [&_div]:gap-0 [&_input]:ml-[-16px] [&_.select-trigger]:ml-[-16px]'>
            <PatientInputField
              disabled={disabled}
              control={control}
              name={'name' as FieldPath<T>}
              label='이름'
              inputFieldName='NAME'
              endPoint='name'
              className={cn(
                '[&>div]:right-9',
                `${control._formState.errors.name?.type === 'historyChange' ? '[&>input]:border-blue-500 [&>input]:!opacity-100' : ''} `
              )}
            />
            <PatientCommSelectField
              disabled={disabled}
              control={control}
              label='성별'
              endPoint='genderCode'
              inputFieldName='GENDER_CODE_ID'
              options={globalState.get('gender')?.data ?? []}
              name={'genderCodeId' as FieldPath<T>}
              className={cn(
                '[&>div]:mr-[14px] [&>div]:!mt-[6px]',
                `${control._formState.errors.genderCodeId?.type === 'historyChange' ? '[&>button[role="combobox"]]:border-blue-500 [&>button[role="combobox"]]:!opacity-100' : ''} `
              )}
              placeholder='선택'
            />
            <PatientCommSelectField
              disabled={disabled}
              control={control}
              options={globalState.get('visit')?.data ?? []}
              label='초진여부'
              name={'visitCodeId' as FieldPath<T>}
              endPoint='visitCode'
              inputFieldName='VISIT_CODE_ID'
              className={cn(
                '[&>div]:mr-[14px] [&>div]:!mt-[6px]',
                `${control._formState.errors.visitCodeId?.type === 'historyChange' ? '[&>button]:border-blue-500 [&>button]:!opacity-100' : ''} `
              )}
              placeholder='선택'
            />
          </div>
          <div className='flex flex-col gap-[10px]'>
            <PatientInputField
              disabled={disabled}
              control={control}
              name={'age' as FieldPath<T>}
              label='나이'
              inputFieldName='AGE'
              endPoint='age'
              className={cn(
                `${control._formState.errors.age?.type === 'historyChange' ? '[&>input]:border-blue-500 [&>input]:!opacity-100' : ''} `
              )}
            />

            <PatientInputField
              disabled={disabled}
              control={control}
              name={'registrationNumber' as FieldPath<T>}
              label='환자등록번호'
              inputFieldName='REGISTRATION_NUMBER'
              endPoint='registrationNumber'
              className={cn(
                `${control._formState.errors.registrationNumber?.type === 'historyChange' ? '[&>input]:border-blue-500 [&>input]:!opacity-100' : ''} `
              )}
            />

            <PatientInputField
              disabled={disabled}
              control={control}
              name={'admissionConfirmer' as FieldPath<T>}
              label={'수용확정자'}
              inputFieldName='ADMISSION_CONFIRMER'
              endPoint='admissionConfirmer'
              className={cn(
                `${control._formState.errors.admissionConfirmer?.type === 'historyChange' ? '[&>input]:border-blue-500 [&>input]:!opacity-100' : ''} `
              )}
            />
          </div>
        </div>
      </div>
    </div>
  );
};
