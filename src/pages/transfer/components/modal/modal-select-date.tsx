import { useForm } from 'react-hook-form';
import { Form, FormField, FormItem, FormLabel } from '@/components/ui/form';

import dayjs from 'dayjs';
import { Button } from '@/components/ui/button';
import { GlobalDialogProps } from '@/global-state/types/global-dialog';
import { closeGlobalDialog } from '@/global-state/store/use-global-dialog-store';
import DatePicker from '@/components/date-picker';
import { toast } from 'sonner';

interface TransferSelectDateModalProps extends GlobalDialogProps {
  onSelectDateRange: (
    startDate?: dayjs.Dayjs | null,
    endDate?: dayjs.Dayjs | null
  ) => void;
  startDate?: string | null;
  endDate?: string | null;
}
export const TransferSelectDateModal = ({
  onSelectDateRange,
  startDate,
  endDate
}: TransferSelectDateModalProps) => {
  const form = useForm({
    defaultValues: {
      startDate: startDate ? dayjs(startDate) : null,
      endDate: endDate ? dayjs(endDate) : null
    }
  });

  const onSubmit = () => {
    const { startDate, endDate } = form.getValues();
    if (
      (!startDate && !endDate) ||
      (startDate && !endDate) ||
      (!startDate && endDate)
    ) {
      // báo lỗi: "시작일과 종료일을 모두 선택해주세요."
      toast.error('시작일과 종료일을 모두 선택해주세요.', {
        position: 'top-center'
      });
      return;
    }
    if (
      startDate &&
      endDate &&
      (startDate.isAfter(endDate) || startDate.isSame(endDate))
    ) {
      toast.error('시작일은 종료일보다 이전이어야 합니다.', {
        position: 'top-center'
      });
      return;
    }
    // hợp lệ, xử lý tiếp
    onSelectDateRange(startDate, endDate);
    closeGlobalDialog();
  };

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
          onClick={onSubmit}
          className='bg-[#B3261E] text-white rounded px-5 py-2 text-sm font-semibold hover:bg-[#a01b17] transition'>
          확인
        </Button>
      </div>
    </div>
  );
};
