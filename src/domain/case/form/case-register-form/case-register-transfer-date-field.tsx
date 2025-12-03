import { Calendar } from '@/components/calendar/calendar';
import { Button } from '@/components/ui/button';
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage
} from '@/components/ui/form';
import {
  Popover,
  PopoverContent,
  PopoverTrigger
} from '@/components/ui/popover';
import { cn } from '@/lib/utils';
import dayjs from 'dayjs';
import { CalendarIcon } from 'lucide-react';
import { useState } from 'react';
import { Control } from 'react-hook-form';
import { CASE_MAIN_CASE_TYPE } from '../../const/const-case-main';
import { CaseRegisterSchema } from '../../schema/case-register-schema';

interface CaseRegisterTransferDateFieldProps {
  control: Control<CaseRegisterSchema>;
  caseType: CASE_MAIN_CASE_TYPE.HOSPITAL | CASE_MAIN_CASE_TYPE.PRMD;
}

export const CaseRegisterTransferDateField = ({
  control,
  caseType
}: CaseRegisterTransferDateFieldProps) => {
  const [isCalendarOpen, setIsCalendarOpen] = useState(false);

  return (
    <FormField
      control={control}
      name='transferDate'
      render={({ field, fieldState }) => {
        return (
          <FormItem className='grid grid-cols-[80px_auto] items-center space-y-0 w-full'>
            <FormLabel
              className={`whitespace-nowrap dark:text-gray-300 ${fieldState.error ? 'text-red-500' : ''}`}>
              {caseType === CASE_MAIN_CASE_TYPE.HOSPITAL
                ? '환자 내원일'
                : '환자 이송일'}
            </FormLabel>
            <Popover open={isCalendarOpen} onOpenChange={setIsCalendarOpen}>
              <PopoverTrigger asChild>
                <FormControl>
                  <Button
                    variant={'outline'}
                    className={cn(
                      'justify-between text-left font-normal bg-[#252526] shadow-[inset_0px_2px_3px_#00000029,0px_0px_2px_#FFFFFF14] hover:dark:text-gray-300',
                      !field.value && 'text-muted-foreground'
                    )}>
                    {field.value ? (
                      dayjs(field.value).format('YYYY-MM-DD')
                    ) : (
                      <span>날짜 선택</span>
                    )}
                    <span>
                      <CalendarIcon className='ml-auto h-4 w-4 dark:text-gray-300' />
                    </span>
                  </Button>
                </FormControl>
              </PopoverTrigger>
              <PopoverContent className='w-full p-0 dark:text-gray-300' align='start'>
                <Calendar
                  defaultDate={field.value ? dayjs(field.value) : dayjs()}
                  defaultSetSelectDate={(date: dayjs.Dayjs | null) => {
                    if (date) {
                      field.onChange(date.format('YYYY-MM-DD'));
                    }
                    setIsCalendarOpen(false);
                  }}
                  size='sm'
                />
              </PopoverContent>
            </Popover>
            <FormMessage
              className={`${fieldState.error ? 'text-red-500 whitespace-nowrap ml-[86px] pt-1' : ''}`}
            />
          </FormItem>
        );
      }}
    />
  );
};
