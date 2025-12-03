import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
// import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { GlobalStateConfigType } from '@/global-state/types/global-comm';
import { Control, FieldValues } from 'react-hook-form';
import { TransferPatientFormSchema } from '../../schema/transfer-patient';
import { PatientReferrerFields } from '@/domain/patient/form/patient-field/patient-referrer-fields/patient-referrer-field';
// import { PatientCommSelectField } from '@/domain/patient/form/patient-field/patient-comm-select-field';

interface PatientPersonalFormProps<
  TFieldValues extends FieldValues = FieldValues
> {
  globalStatus: GlobalStateConfigType;
  control: Control<TFieldValues>;
  display?: boolean;
}
export const PatientPersonalForm = ({
  globalStatus,
  control,
  display
}: PatientPersonalFormProps<TransferPatientFormSchema>) => {
  return (
    <div className='w-full '>
      <h2 className='dark:text-[#666666]'>인적사항</h2>
      <div className='flex w-full mt-3'>
        {/* Cột trái */}
        <div className='flex-1'>
          <div className='flex items-center gap-6 mb-2'>
            {/* Ngày */}
            <FormField
              name='date.date'
              control={control}
              render={({ field }) => (
                <FormItem className='flex items-center space-y-0 gap-2'>
                  <FormLabel className='min-w-12 whitespace-nowrap text-gray-200'>
                    날짜
                  </FormLabel>
                  <FormControl>
                    <Input
                      className={`w-28 bg-[#232328] border border-gray-700 rounded px-2 py-1 text-white ${display ? 'pointer-events-none outline-none border-none' : ''}`}
                      {...field}
                      value={field.value ?? ''}
                      disabled={display}
                      readOnly={true}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            {/* Giờ */}
            <FormField
              name='date.time'
              control={control}
              render={({ field }) => (
                <FormItem className='flex items-center space-y-0 gap-2'>
                  <FormLabel className='min-w-12 whitespace-nowrap text-gray-200'>
                    시간
                  </FormLabel>
                  <FormControl>
                    <Input
                      className={`w-28 bg-[#232328] border border-gray-700 rounded px-2 py-1 text-white ${display ? 'pointer-events-none outline-none border-none' : ''}`}
                      {...field}
                      value={field.value ?? ''}
                      disabled={display}
                      readOnly={true}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
          {/* 의뢰자 */}
          <div className='flex items-center gap-4 mb-2'>
            <div className='flex flex-col justify-between w-[400px] md:pb-0 pb-3'>
              <PatientReferrerFields
                globalState={globalStatus}
                control={control}
              />
            </div>
          </div>
          {/* 기타 */}
          <div className='flex items-center gap-2 mb-2'>
            {/* <RadioGroupItem value={} /> */}

            <FormLabel className='min-w-12 whitespace-nowrap text-gray-200'>
              기타
            </FormLabel>

            <Input
              className='w-40 bg-[#232328] border border-gray-700 rounded px-2 py-1 text-white'
              disabled={display}
            />
          </div>
        </div>
        <div className='flex-1 border-l border-gray-700 pl-8'>
          <div className='grid grid-cols-2 gap-x-2 gap-y-2'>
            {/* Tên và tuổi */}
            <FormField
              name='name'
              control={control}
              render={({ field }) => (
                <FormItem className='flex items-center space-y-0 gap-2'>
                  <FormLabel className='min-w-20 whitespace-nowrap text-gray-200'>
                    이름
                  </FormLabel>
                  <FormControl>
                    <Input
                      {...field}
                      className='w-32 bg-[#232328] border border-gray-700 rounded px-2 py-1 text-white'
                      disabled={display}
                      value={field.value ?? ''}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              name='age'
              control={control}
              render={({ field }) => (
                <FormItem className='flex items-center space-y-0 gap-2'>
                  <FormLabel className='min-w-20 whitespace-nowrap text-gray-200'>
                    나이
                  </FormLabel>
                  <FormControl>
                    <Input
                      {...field}
                      className='w-32 bg-[#232328] border border-gray-700 rounded px-2 py-1 text-white'
                      disabled={display}
                      value={field.value ?? ''}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            {/* Giới tính và số đăng ký bệnh nhân */}
            {/* <PatientCommSelectField
              control={control}
              label='성별'
              endPoint='genderCode'
              inputFieldName='GENDER_CODE_ID'
              options={globalState.get('gender')?.data ?? []}
              name={'genderCodeId' as FieldPath<T>}
              className='[&>div]:mr-[14px] [&>div]:!mt-[6px]'
            /> */}
            <FormField
              name='registrationNumber'
              control={control}
              render={({ field }) => (
                <FormItem className='flex items-center space-y-0 gap-2'>
                  <FormLabel className='min-w-20 whitespace-nowrap text-gray-200'>
                    환자등록번호
                  </FormLabel>
                  <FormControl>
                    <Input
                      {...field}
                      className='w-32 bg-[#232328] border border-gray-700 rounded px-2 py-1 text-white'
                      disabled={display}
                      value={field.value ?? ''}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            {/* 초진여부 và 수용확정자 */}
            <FormField
              name='visitCodeId'
              control={control}
              render={({ field }) => {
                const options = globalStatus.get('visit')?.data;
                const filteredOptions =
                  options?.filter((f) => f.id === field.value) ?? [];
                return (
                  <FormItem className='flex items-center space-y-0 gap-2'>
                    <FormLabel className='min-w-20 whitespace-nowrap text-gray-200'>
                      초진여부
                    </FormLabel>
                    <FormControl>
                      <Input
                        {...field}
                        className='w-32 bg-[#232328] border border-gray-700 rounded px-2 py-1 text-white'
                        disabled={display}
                        value={filteredOptions[0]?.detailCodeName}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                );
              }}
            />
            <FormField
              name='admissionConfirmer'
              control={control}
              render={({ field }) => (
                <FormItem className='flex items-center space-y-0 gap-2'>
                  <FormLabel className='min-w-20 whitespace-nowrap text-gray-200'>
                    수용확정자
                  </FormLabel>
                  <FormControl>
                    <Input
                      {...field}
                      className='w-32 bg-[#232328] border border-gray-700 rounded px-2 py-1 text-white'
                      disabled={display}
                      value={field.value ?? ''}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
        </div>
      </div>
      <div className='border-b border-gray-700 mt-3' />
    </div>
  );
};
