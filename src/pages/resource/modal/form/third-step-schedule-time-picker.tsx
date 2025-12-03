import { TimePicker } from '@/components/time-picker/time-picker';
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage
} from '@/components/ui/form';
import { cn } from '@/lib/utils';
import { Control, FieldValues, useFormContext } from 'react-hook-form';
import { RequestPostAvailableFormSchema } from '../../schema/available-schedule-form-schema';
interface ScheduleTimePickerProps<
  TFieldValues extends FieldValues = RequestPostAvailableFormSchema
> {
  startTimeName: 'startTime';
  endTimeName: 'endTime';
  control: Control<TFieldValues>;
  isEdit?: boolean;
}
export const ScheduleTimePicker = ({
  startTimeName,
  endTimeName,
  control,
  isEdit
}: ScheduleTimePickerProps) => {
  const form = useFormContext<RequestPostAvailableFormSchema>();
  const trigger = form.watch('availablePattern');
  if (trigger !== 'IRREGULAR') return null;
  return (
    <div className='flex flex-col gap-3 justify-between space-y-0'>
      <FormField
        name={startTimeName}
        control={control}
        render={({ field, formState }) => {
          const { defaultValues } = formState;
          const isWeekly = defaultValues?.frequency === 'WEEKLY';
          const disabled = isEdit && isWeekly;

          return (
            <FormItem className='flex whitespace-nowrap items-center gap-7 space-y-0'>
              <FormLabel>시작 시간</FormLabel>
              <FormControl>
                <TimePicker
                  value={field.value}
                  onChange={field.onChange}
                  disabled={disabled}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          );
        }}
      />
      <FormField
        name={endTimeName}
        control={control}
        render={({ field, formState }) => {
          const { defaultValues } = formState;
          const isWeekly = defaultValues?.frequency === 'WEEKLY';
          const disabled = isEdit && isWeekly;
          return (
            <FormItem
              className={cn(
                'flex whitespace-nowrap items-center gap-7 relative space-y-1'
              )}>
              <FormLabel className={formState.errors.endTime && 'text-red-600'}>
                종료 시간
              </FormLabel>
              <FormControl>
                <TimePicker
                  value={field.value}
                  onChange={(time) => {
                    field.onChange(time);
                  }}
                  disabled={disabled}
                />
              </FormControl>
              <FormMessage
                className={cn(
                  'text-xs absolute -bottom-5 right-0 text-red-600'
                )}
              />
            </FormItem>
          );
        }}
      />
    </div>
  );
};
