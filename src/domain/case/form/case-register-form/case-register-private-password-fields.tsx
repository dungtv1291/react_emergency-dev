import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Switch } from '@/components/ui/switch';
import { Control, useWatch } from 'react-hook-form';
import { CaseRegisterSchema } from '../../schema/case-register-schema';
interface CaseRegisterPrivatePasswordFieldsProps {
  control: Control<CaseRegisterSchema>;
  watchName: 'isPrivate';
}
export const CaseRegisterPrivatePasswordFields = ({
  control,
  watchName
}: CaseRegisterPrivatePasswordFieldsProps) => {
  const watchIsPrivate = useWatch({ control, name: watchName, exact: true });

  return (
    <div className='flex items-center gap-4 h-9'>
      <FormField
        control={control}
        name='isPrivate'
        render={({ field }) => (
          <FormItem className='flex space-x-4 space-y-0 items-center'>
            <FormLabel className='whitespace-nowrap dark:text-gray-300'>비밀글 설정</FormLabel>
            <FormControl>
              <Switch
                checked={field.value}
                onCheckedChange={field.onChange}
                className='data-[state=unchecked]:bg-input [&:has([data-state=checked])>span]:bg-[#C10000] data-[state=checked]:bg-[#BBBBBB]'
              />
            </FormControl>
          </FormItem>
        )}
      />
      {watchIsPrivate && (
        <FormField
          control={control}
          name='password'
          render={({ field, fieldState }) => (
            <FormItem className='flex gap-3 items-center space-y-0 w-full'>
              <FormLabel
                className={`whitespace-nowrap dark:text-gray-300 ${fieldState.error ? 'text-red-500' : ''}`}>
                비밀번호
              </FormLabel>
              <FormControl>
                <Input
                  {...field}
                  placeholder='비밀번호 6자리 입력'
                  className='bg-[#252526] shadow-[inset_0px_2px_3px_#00000029,0px_0px_2px_#FFFFFF14] dark:text-gray-300'
                />
              </FormControl>
              <FormMessage
                className={`${fieldState.error ? 'text-red-500 w-full' : ''}`}
              />
            </FormItem>
          )}
        />
      )}
    </div>
  );
};
