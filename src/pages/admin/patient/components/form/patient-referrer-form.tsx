import { TransferPatientFormSchema } from '../../schema/transfer-patient';
import { Control, FieldValues } from 'react-hook-form';

import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage
} from '@/components/ui/form';
// import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
interface PatientReferrerFormProps<
  TFieldValues extends FieldValues = FieldValues
> {
  display?: boolean;
  control: Control<TFieldValues>;
}
export const PatientReferrerForm = ({
  display,
  control
}: PatientReferrerFormProps<TransferPatientFormSchema>) => {
  return (
    <div className='mt-2'>
      <h2 className='dark:text-[#666666] text-sm font-semibold mb-2'>
        의뢰정보
      </h2>
      <div className='flex gap-4 mb-2'>
        <FormField
          name='symptoms'
          control={control}
          render={({ field }) => (
            <FormItem className='flex items-center flex-1 gap-2'>
              <FormLabel className='min-w-12 whitespace-nowrap text-gray-200'>
                증상
              </FormLabel>
              <FormControl>
                <Input
                  disabled={display}
                  {...field}
                  className={`w-full bg-[#232328] border border-gray-700 rounded px-3 py-2 text-white ${display ? 'pointer-events-none outline-none border-none' : ''}`}
                  value={field.value ?? ''}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          name='diagnosis'
          control={control}
          render={({ field }) => (
            <FormItem className='flex items-center flex-1 gap-2'>
              <FormLabel className='min-w-12 whitespace-nowrap text-gray-200'>
                진단명
              </FormLabel>
              <FormControl>
                <Input
                  disabled={display}
                  {...field}
                  className={`w-full bg-[#232328] border border-gray-700 rounded px-3 py-2 text-white ${display ? 'pointer-events-none outline-none border-none' : ''}`}
                  value={field.value ?? ''}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
      </div>
      <FormField
        name='referralReason'
        control={control}
        render={({ field }) => (
          <FormItem className='flex items-center gap-2 mb-2'>
            <FormLabel className='min-w-12 whitespace-nowrap text-gray-200'>
              의뢰사유
            </FormLabel>
            <FormControl>
              <Input
                {...field}
                disabled={display}
                className={`w-full bg-[#232328] border border-gray-700 rounded px-3 py-2 text-white ${display ? 'pointer-events-none outline-none border-none' : ''}`}
                value={field.value ?? ''}
              />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />
      <FormField
        name='forwardingInfo'
        control={control}
        render={({ field }) => (
          <FormItem className='flex items-center gap-2 mb-2'>
            <FormLabel className='min-w-12 whitespace-nowrap text-gray-200'>
              전달사항
            </FormLabel>
            <FormControl>
              <Input
                {...field}
                disabled={display}
                className={`w-full bg-[#232328] border border-gray-700 rounded px-3 py-2 text-white ${display ? 'pointer-events-none outline-none border-none' : ''}`}
                value={field.value ?? ''}
              />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />
      <div className='border-b border-gray-700 mt-3' />
    </div>
  );
};
