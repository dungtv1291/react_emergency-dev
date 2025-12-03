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
  name: 'acceptCondition';
  control: Control<TFieldValues, 'acceptCondition'>;
  isEdit?: boolean;
}

enum ACCEPT_CONDITION_LABEL {
  'EMERGENCY' = '응급처치만 가능',
  'ALL' = '수용 가능',
  'BYPASS' = 'Bypass 요함'
}
const ACCEPT_CONDITION_VALUES = ['EMERGENCY', 'ALL', 'BYPASS'] as const;
export const InitStepSelectAcceptCondition = ({
  name,
  control,
  isEdit,
}: StepInitProps<RequestPostAvailableFormSchema>) => {
  return (
    <FormField
      name={name}
      control={control}
      render={({ field }) => {
        return (
          <FormItem className='flex whitespace-nowrap items-center gap-4 mt-8'>
            <FormLabel className='pt-1 w-[68px]'>수용가능여부</FormLabel>
            <Select
              onValueChange={field.onChange}
              defaultValue={field.value as string}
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
                {ACCEPT_CONDITION_VALUES.map((value) => (
                  <SelectItem key={value} value={value.toString()}>
                    {ACCEPT_CONDITION_LABEL[value]}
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
