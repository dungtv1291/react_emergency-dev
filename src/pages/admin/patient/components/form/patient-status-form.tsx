import {
  FormControl,
  FormField,
  FormItem,
  FormLabel
  // FormDescription,
  // FormMessage
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { GlobalStateConfigType } from '@/global-state/types/global-comm';
import { Control, FieldValues } from 'react-hook-form';
import { TransferPatientFormSchema } from '../../schema/transfer-patient';
interface PatientStatusFormProps<
  TFieldValues extends FieldValues = FieldValues
> {
  globalStatus: GlobalStateConfigType;
  control: Control<TFieldValues>;
  display?: boolean;
}
export const PatientStatusForm = ({
  globalStatus,
  display,
  control
}: PatientStatusFormProps<TransferPatientFormSchema>) => {
  return (
    <div className='w-full mx-auto mt-2 pr-8'>
      <h2 className='dark:text-[#666666]'>인적사항</h2>
      {/* 활력징후 */}
      <div className='my-2'>
        <div className='flex gap-2 mb-1'>
          <FormLabel className='min-w-16 whitespace-nowrap text-gray-200'>
            활력징후
          </FormLabel>
          <div className='flex flex-col gap-y-2'>
            <div className='flex items-center gap-2'>
              <FormField
                name='sys'
                control={control}
                render={({ field }) => (
                  <FormItem className='flex items-center gap-1'>
                    <FormControl>
                      <Input
                        {...field}
                        value={field.value ?? ''}
                        disabled={display}
                        className='w-16 bg-[#232328] border border-gray-700 rounded px-2 py-1 text-white'
                      />
                    </FormControl>
                  </FormItem>
                )}
              />
              <span className='text-gray-400'>/</span>
              <FormField
                name='dia'
                control={control}
                render={({ field }) => (
                  <FormItem className='flex items-center gap-1'>
                    <FormControl>
                      <Input
                        {...field}
                        value={field.value ?? ''}
                        disabled={display}
                        className='w-16 bg-[#232328] border border-gray-700 rounded px-2 py-1 text-white'
                      />
                    </FormControl>
                  </FormItem>
                )}
              />
              <span className='text-gray-400'>mmHg</span>
              <FormField
                name='heartRate'
                control={control}
                render={({ field }) => (
                  <FormItem className='flex items-center gap-1 ml-2'>
                    <FormControl>
                      <Input
                        {...field}
                        value={field.value ?? ''}
                        disabled={display}
                        className='w-16 bg-[#232328] border border-gray-700 rounded px-2 py-1 text-white'
                      />
                    </FormControl>
                  </FormItem>
                )}
              />
              <span className='text-gray-400'>회</span>
            </div>
            <div className='flex items-center gap-2 mb-1'>
              <FormField
                name='breathRate'
                control={control}
                render={({ field }) => (
                  <FormItem className='flex items-center gap-1'>
                    <FormControl>
                      <Input
                        {...field}
                        value={field.value ?? ''}
                        disabled={display}
                        className='w-16 bg-[#232328] border border-gray-700 rounded px-2 py-1 text-white'
                      />
                    </FormControl>
                  </FormItem>
                )}
              />
              <span className='text-gray-400'>회</span>
              <FormField
                name='oxygen'
                control={control}
                render={({ field }) => (
                  <FormItem className='flex items-center gap-1 ml-2'>
                    <FormControl>
                      <Input
                        {...field}
                        value={field.value ?? ''}
                        disabled={display}
                        className='w-16 bg-[#232328] border border-gray-700 rounded px-2 py-1 text-white'
                      />
                    </FormControl>
                  </FormItem>
                )}
              />
              <span className='text-gray-400'>%</span>
              <FormField
                name='temperature'
                control={control}
                render={({ field }) => (
                  <FormItem className='flex items-center gap-1 ml-2'>
                    <FormControl>
                      <Input
                        {...field}
                        value={field.value ?? ''}
                        disabled={display}
                        className='w-16 bg-[#232328] border border-gray-700 rounded px-2 py-1 text-white'
                      />
                    </FormControl>
                  </FormItem>
                )}
              />
              <span className='text-gray-400'>℃</span>
            </div>
          </div>
        </div>
      </div>
      {/* 의식상태 */}
      <div className='flex items-center gap-2 mb-2'>
        <FormLabel className='min-w-16 whitespace-nowrap text-gray-200'>
          의식상태
        </FormLabel>
        <FormField
          name='consciousnessCodeId'
          control={control}
          render={({ field }) => {
            const options = globalStatus.get('consciousness')?.data;
            const consciousness = options?.find(
              (item) => item.id === field.value
            );
            return (
              <FormItem className='flex items-center gap-1'>
                <FormControl>
                  <Input
                    {...field}
                    value={consciousness?.detailCodeName ?? ''}
                    disabled={display}
                    className='w-full bg-[#232328] border border-gray-700 rounded px-2 py-1 text-white'
                  />
                </FormControl>
              </FormItem>
            );
          }}
        />
      </div>
      {/* 메모 */}
      <div className='flex items-center gap-2 mb-2'>
        <FormLabel className='min-w-16 whitespace-nowrap text-gray-200'>
          메모
        </FormLabel>
        <FormField
          name='memoCodeId'
          control={control}
          render={({ field }) => {
            const options = globalStatus.get('memo')?.data;
            const memoCategory = options?.find(
              (item) => item.id === field.value
            );
            return (
              <FormItem className='flex items-center gap-1'>
                <FormControl>
                  <Input
                    {...field}
                    value={memoCategory?.detailCodeName ?? ''}
                    disabled={display}
                    className='w-full bg-[#232328] border border-gray-700 rounded px-2 py-1 text-white'
                  />
                </FormControl>
              </FormItem>
            );
          }}
        />
      </div>
      <div className='flex items-center gap-2'>
        <FormLabel className='min-w-16 text-xs text-gray-400'></FormLabel>
        <FormField
          name='memo'
          control={control}
          render={({ field }) => (
            <FormItem className='flex-1'>
              <FormControl>
                <textarea
                  {...field}
                  rows={2}
                  disabled={display}
                  className='w-full bg-[#232328] border border-gray-700 rounded px-2 py-1 text-white resize-none'
                  value={field.value ?? ''}
                />
              </FormControl>
            </FormItem>
          )}
        />
      </div>
    </div>
  );
};
