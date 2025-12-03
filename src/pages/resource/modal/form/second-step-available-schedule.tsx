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
import { cn } from '@/lib/utils';
import { Control, FieldValues, useFormContext } from 'react-hook-form';
import { RequestPostAvailableFormSchema } from '../../schema/available-schedule-form-schema';
interface SecondStepAvailableScheduleProps<
  TFieldValues extends FieldValues = FieldValues
> {
  name: 'frequency';
  control: Control<TFieldValues, 'availablePattern'>;
  isEdit?: boolean;
}
enum FREQUENCY_LABEL {
  E_NDAYS = '일간',
  WEEKLY = '주간'
}
const FREQUENCY_VALUES = ['E_NDAYS', 'WEEKLY'] as const;

export const SecondStepAvailableSchedule = ({
  name,
  control,
  isEdit
}: SecondStepAvailableScheduleProps<RequestPostAvailableFormSchema>) => {
  const form = useFormContext<RequestPostAvailableFormSchema>();
  const trigger = form.watch('availablePattern');

  if (!trigger) return null;

  return (
    <FormField
      key={trigger}
      name={name}
      control={control}
      render={({ field, formState }) => {
        console.log(field.value, 'field.value');
        return (
          <FormItem className='flex whitespace-nowrap items-center gap-4 mt-8 space-y-0'>
            <FormLabel
              className={cn(
                'pt-1 w-[68px]',
                formState.errors.frequency && 'text-red-600',
                field.value && field.value.length > 0 && 'text-white'
              )}>
              {switchLabel(trigger)}
            </FormLabel>
            <Select
              key={trigger}
              onValueChange={field.onChange}
              value={field.value}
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
                {FREQUENCY_VALUES.map((option) => (
                  <SelectItem key={option} value={option}>
                    {FREQUENCY_LABEL[option]}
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

function switchLabel(trigger: 'ALL' | 'REGULAR' | 'IRREGULAR') {
  switch (trigger) {
    case 'ALL':
      return '항상';
    case 'REGULAR':
      return '정규시간';
    case 'IRREGULAR':
      return '정규외 시간';
  }
}
