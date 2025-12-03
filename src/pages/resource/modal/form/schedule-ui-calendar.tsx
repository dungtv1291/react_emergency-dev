import { Calendar } from '@/components/calendar/calendar';
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';
import { cva } from 'class-variance-authority';
import dayjs from 'dayjs';
import { Control, FieldValues, useFormContext } from 'react-hook-form';
import { RequestPostAvailableFormSchema } from '../../schema/available-schedule-form-schema';
const DAY_OF_WEEK_VALUES = [
  'Sun',
  'Mon',
  'Tue',
  'Wed',
  'Thu',
  'Fri',
  'Sat'
] as const;

const cellStyles = cva(
  'flex items-center justify-center w-8 h-8 rounded-lg transition-colors',
  {
    variants: {
      isIntervalDay: {
        true: 'border border-solid border-yellow-500 rounded-full',
        false: ''
      },
      isSelectedDayOfWeek: {
        true: 'dark:bg-[#3B3B3D] dark:text-[#FF889B] font-bold',
        false: ''
      },
      isPastDay: {
        true: 'opacity-20 dark:bg-transparent pointer-events-none dark:text-[#969696]',
        false: ''
      },
      isToday: {
        true: 'dark:bg-[#242527] dark:text-white',
        false: ''
      }
    },
    compoundVariants: [
      {
        isIntervalDay: true,
        isPastDay: true,
        className: 'border-none' // 스타일 제거
      },
      {
        isSelectedDayOfWeek: true,
        isPastDay: true,
        className: 'bg-transparent' // 배경색 제거
      }
    ]
  }
);

interface SchedulaUiCalendarProps<
  TFieldValues extends FieldValues = FieldValues
> {
  control: Control<TFieldValues>;
}
export const SchedulaUiCalendar = ({
  control
}: SchedulaUiCalendarProps<RequestPostAvailableFormSchema>) => {
  return (
    <FormField
      name='startDate'
      control={control}
      render={({ field }) => {
        return (
          <FormItem>
            <FormControl>
              <div className='flex items-center gap-2'>
                <FormLabel className='w-20'>시작 일</FormLabel>
                <Input
                  {...field}
                  disabled
                  className='border-0 text-white disabled:opacity-100'
                />
              </div>
            </FormControl>
            <Calendar
              defaultSelectDate={field.value ? dayjs(field.value) : null}
              defaultSetSelectDate={(date: dayjs.Dayjs | null) => {
                console.log('Selected date:', date?.format('YYYY-MM-DD'));
                field.onChange(date?.format('YYYY-MM-DD'));
              }}
              classNames={{
                sm_calendar_grid:
                  'border-x-0 border-b-0 bg-transparent p-0 pt-3 mt-2 rounded-none border-t border-[#5f5f5f]',
                sm_cell: 'pointer-events-none ',
                sm_table: 'gap-x-[11px]',
                sm_days_row: 'gap-x-4',
                sm_nav_button_svg: 'bg-[#505050] rounded-sm',
                sm_nav_button_svg_path:
                  'stroke-[#292929] fill-current text-[#222222]',
                sm_nav_button: 'w-5',
                sm_nav_row: 'flex text-[#969696] font-bold',
                sm_day_value: 'dark:text-[#969696]'
              }}
              isPastDayEnabled
              render={({ day, isPastDay }) => {
                const form = useFormContext<RequestPostAvailableFormSchema>();
                const interval = Number(form.watch('interval'));
                const dayOfWeek = form.watch('dayOfWeek') || [];
                const today = dayjs();
                const selectedDate = field.value ? dayjs(field.value) : null;

                // 간격 계산
                const daysSinceToday = Math.floor(
                  (day.startOf('day').unix() -
                    (selectedDate?.startOf('day').unix() ||
                      today.startOf('day').unix())) /
                    (24 * 60 * 60)
                );
                const isIntervalDay =
                  interval > 0 &&
                  daysSinceToday >= 0 &&
                  daysSinceToday % interval === 0;

                // 요일 확인
                const dayName = day.format(
                  'ddd'
                ) as (typeof DAY_OF_WEEK_VALUES)[number];
                const isSelectedDayOfWeek = selectedDate
                  ? (day.isAfter(selectedDate) ||
                      day.isSame(selectedDate, 'day')) &&
                    dayOfWeek.includes(dayName)
                  : dayOfWeek.includes(dayName);
                const isToday = today.isSame(day, 'day');

                return (
                  <div
                    onClick={() => {
                      field.onChange(day.format('YYYY-MM-DD'));
                    }}
                    key={day.format('YYYY-MM-DD')}
                    className={cn(
                      '',
                      cellStyles({
                        isIntervalDay,
                        isSelectedDayOfWeek,
                        isPastDay,
                        isToday
                      })
                    )}>
                    {day.format('D')}
                  </div>
                );
              }}
            />
          </FormItem>
        );
      }}
    />
  );
};
