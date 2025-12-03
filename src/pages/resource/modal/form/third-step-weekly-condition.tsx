import { Checkbox } from '@/components/ui/checkbox';
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage
} from '@/components/ui/form';
import { Label } from '@/components/ui/label';
import { cn } from '@/lib/utils';
import { Control, FieldValues, useFormContext } from 'react-hook-form';
import { RequestPostAvailableFormSchema } from '../../schema/available-schedule-form-schema';

interface WeeklyConditionProps<
  TFieldValues extends FieldValues = RequestPostAvailableFormSchema
> {
  name: 'dayOfWeek';
  control: Control<TFieldValues, 'dayOfWeek'>;
  isEdit?: boolean;
}

enum DAY_OF_WEEK_LABEL {
  Mon = '월',
  Tue = '화',
  Wed = '수',
  Thu = '목',
  Fri = '금',
  Sat = '토',
  Sun = '일'
}
const DAY_OF_WEEK_VALUES = [
  'Mon',
  'Tue',
  'Wed',
  'Thu',
  'Fri',
  'Sat',
  'Sun'
] as const;
export const WeeklyCondition = ({
  name,
  control,
  isEdit
}: WeeklyConditionProps) => {
  const form = useFormContext<RequestPostAvailableFormSchema>();
  const trigger = form.watch('frequency');

  if (trigger !== 'WEEKLY') return null;
  return (
    <FormField
      name={name}
      control={control}
      render={({ field, formState }) => {
        return (
          <FormItem className='flex whitespace-nowrap items-center gap-9 pt-5 border-t border-[#676768] relative'>
            {/* <FormLabel className={formState.errors && 'text-red-600'}> */}
            <FormLabel
              className={cn(
                formState.errors.interval && 'text-red-600',
                field.value?.length > 0 && 'text-white'
              )}>
              요일선택
            </FormLabel>
            <FormControl>
              <div className='grid grid-cols-4 gap-4'>
                {DAY_OF_WEEK_VALUES.map((day) => (
                  <Label className='flex items-center gap-2' key={day}>
                    <Checkbox
                      disabled={isEdit}
                      className='
                      dark:text-white
                      border border-[#dddddd0d]
                      bg-gradient-to-b from-[#505053] to-[#424246]
                      shadow-[0px_2px_3px_#0000000F]
                      dark:border-[#dddddd0d]
                      dark:bg-gradient-to-b dark:from-[#505053] dark:to-[#424246] dark:shadow-[0px_2px_3px_#0000000F]'
                      checked={field.value?.includes(day)}
                      onCheckedChange={(checked) => {
                        const newValue = checked
                          ? [...(field.value || []), day]
                          : field.value?.filter((d) => d !== day);

                        field.onChange(newValue);
                      }}
                    />
                    <div className='whitespace-nowrap'>
                      {DAY_OF_WEEK_LABEL[day]}
                    </div>
                  </Label>
                ))}
              </div>
            </FormControl>
            <FormMessage
              className={cn(
                formState.errors && 'text-xs absolute top-0 right-0',
                'text-red-600'
              )}
            />
          </FormItem>
        );
      }}
    />
  );
};
