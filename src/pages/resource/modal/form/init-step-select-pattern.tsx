import {
  FormControl,
  FormField,
  FormItem,
  FormLabel
} from '@/components/ui/form';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select';
import { Control, FieldValues } from 'react-hook-form';
import { RequestPostAvailableFormSchema } from '../../schema/available-schedule-form-schema';
interface StepInitProps<TFieldValues extends FieldValues = FieldValues> {
  name: 'availablePattern';
  control: Control<TFieldValues, 'availablePattern'>;
  isEdit?: boolean;
}

enum PATTERN_LABEL {
  ALL = '24시간',
  REGULAR = '정규시간',
  IRREGULAR = '정규시간 외'
}
const AVAILABLE_PATTERN_VALUES = ['ALL', 'REGULAR', 'IRREGULAR'] as const;
export const InitStepSelectPattern = ({
  name,
  control,
  isEdit
}: StepInitProps<RequestPostAvailableFormSchema>) => {
  return (
    <FormField
      name={name}
      control={control}
      render={({ field }) => {
        return (
          <FormItem className='flex whitespace-nowrap items-center gap-4 mt-8'>
            <FormLabel className='pt-1 w-[68px]'>선택유형</FormLabel>
            <Select
              onValueChange={field.onChange}
              defaultValue={field.value}
              disabled={isEdit}>
              <FormControl>
                <SelectTrigger
                  className='w-[210px]
                 dark:bg-[#252526] dark:shadow-[inset_0px_2px_3px_#00000050, 0px_0px_2px_#FFFFFF29]
                h-9 '>
                  <SelectValue placeholder='선택' />
                </SelectTrigger>
              </FormControl>
              <SelectContent>
                {AVAILABLE_PATTERN_VALUES.map((value) => (
                  <SelectItem key={value} value={value}>
                    {PATTERN_LABEL[value]}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </FormItem>
        );
      }}
    />
  );
};
