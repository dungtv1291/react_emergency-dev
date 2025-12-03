import { useForm } from 'react-hook-form';
import { Form, FormField, FormItem, FormLabel } from '@/components/ui/form';

import dayjs from 'dayjs';
import { Button } from '@/components/ui/button';
import { GlobalDialogProps } from '@/global-state/types/global-dialog';
import { closeGlobalDialog } from '@/global-state/store/use-global-dialog-store';
import DatePicker from '@/components/date-picker';
interface AdminPatientSelectDateModalProps extends GlobalDialogProps {
  onSelectDateRange: (
    startDate?: dayjs.Dayjs | null,
    endDate?: dayjs.Dayjs | null
  ) => void;
  startDate?: string | null;
  endDate?: string | null;
}
export const AdminPatientSelectDateModal = ({
  onSelectDateRange,
  startDate,
  endDate
}: AdminPatientSelectDateModalProps) => {
  const form = useForm({
    defaultValues: {
      startDate: startDate ? dayjs(startDate) : null,
      endDate: endDate ? dayjs(endDate) : null
    }
  });

  return (
    <div className='rounded-lg shadow-lg relative'>
      {/* Title */}
      <div className='text-sm text-[#666] font-semibold mb-5'>
        조회기간 선택하기
      </div>
      <Form {...form}>
        <form id='patient-select-date-modal'>
          <div className='flex flex-col gap-3'>
            <div className='flex items-center gap-2'>
              <FormField
                control={form.control}
                name='startDate'
                render={({ field, fieldState }) => {
                  return (
                    <FormItem className='grid grid-cols-[80px_auto] items-center space-y-0 w-full'>
                      <FormLabel
                        className={`whitespace-nowrap dark:text-gray-300 ${fieldState.error ? 'text-red-500' : ''}`}>
                        시작일
                      </FormLabel>
                      <DatePicker
                        value={field.value}
                        onChange={(value) => {
                          field.onChange(value);
                        }}
                        placeholder='의뢰일시 선택'
                        format='YYYY-MM-DD'
                        size='sm'
                        showClearButton={true}
                      />
                    </FormItem>
                  );
                }}
              />
            </div>
            <div className='flex items-center gap-2'>
              <FormField
                control={form.control}
                name='endDate'
                render={({ field, fieldState }) => {
                  return (
                    <FormItem className='grid grid-cols-[80px_auto] items-center space-y-0 w-full'>
                      <FormLabel
                        className={`whitespace-nowrap dark:text-gray-300 ${fieldState.error ? 'text-red-500' : ''}`}>
                        종료일
                      </FormLabel>
                      <DatePicker
                        value={field.value}
                        onChange={(value) => {
                          field.onChange(value);
                        }}
                        placeholder='의뢰일시 선택'
                        format='YYYY-MM-DD'
                        size='sm'
                        showClearButton={true}
                      />
                      {/* <Popover
                        open={isEndCalendarOpen}
                        onOpenChange={setIsEndCalendarOpen}>
                        <PopoverTrigger asChild>
                          <FormControl>
                            <div className='relative'>
                              <Input
                                className={cn(
                                  'justify-between text-left font-normal bg-[#252526] shadow-[inset_0px_2px_3px_#00000029,0px_0px_2px_#FFFFFF14] hover:dark:text-gray-300',
                                  !field.value && 'text-muted-foreground'
                                )}
                                placeholder=''
                                value={
                                  field.value
                                    ? dayjs(field.value).format('YYYY-MM-DD')
                                    : ''
                                }
                                readOnly
                              />
                              <Clock
                                className='absolute right-2 top-2 text-gray-400'
                                size={18}
                              />
                            </div>
                          </FormControl>
                        </PopoverTrigger>
                        <PopoverContent
                          className='w-full p-0 dark:text-gray-300'
                          align='start'>
                          <Calendar
                            defaultDate={
                              field.value ? dayjs(field.value) : dayjs()
                            }
                            defaultSetSelectDate={(
                              date: dayjs.Dayjs | null
                            ) => {
                              if (date) {
                                field.onChange(date.format('YYYY-MM-DD'));
                              }
                              setIsEndCalendarOpen(false);
                            }}
                            size='sm'
                          />
                        </PopoverContent>
                      </Popover> */}
                    </FormItem>
                  );
                }}
              />
            </div>
          </div>
        </form>
      </Form>
      {/* Divider */}
      <div className='border-b border-[#222326] my-5' />
      {/* Confirm button */}
      <div className='flex justify-end'>
        <Button
          onClick={() => {
            const { startDate, endDate } = form.getValues();
            onSelectDateRange(startDate, endDate);
            closeGlobalDialog();
          }}
          className='bg-[#B3261E] text-white rounded px-5 py-2 text-sm font-semibold hover:bg-[#a01b17] transition'>
          확인
        </Button>
      </div>
    </div>
  );
};
