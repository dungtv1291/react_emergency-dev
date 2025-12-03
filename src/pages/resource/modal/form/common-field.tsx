import {
  FormControl,
  FormField,
  FormItem,
  FormLabel
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Control, FieldValues } from 'react-hook-form';
import { RequestPostAvailableFormSchema } from '../../schema/available-schedule-form-schema';

interface RemarkFieldProps<TFieldValues extends FieldValues = FieldValues> {
  name: 'remarks';
  control: Control<TFieldValues, 'remarks'>;
  isEdit?: boolean;
}

export const RemarkField = ({
  name,
  control,
  isEdit
}: RemarkFieldProps<RequestPostAvailableFormSchema>) => {
  return (
    <FormField
      name={name}
      control={control}
      render={({ field, formState }) => {
        const { defaultValues } = formState;
        const disabled = isEdit && defaultValues?.frequency === 'WEEKLY';
        return (
          <FormItem className='flex whitespace-nowrap items-center justify-between space-y-0'>
            <FormLabel>비고</FormLabel>
            <FormControl>
              <Input
                {...field}
                disabled={disabled}
                value={field.value ?? undefined}
                placeholder='비고란 입력'
                className='w-60
                 dark:bg-[#252526] dark:shadow-[inset_0px_2px_3px_#00000050, 0px_0px_2px_#FFFFFF29]
                h-9'
              />
            </FormControl>
          </FormItem>
        );
      }}
    />
  );
};
