import { TimePicker } from '@/components/time-picker/time-picker';
import { Button } from '@/components/ui/button';
import {
  FormControl,
  FormField,
  FormItem,
  FormMessage
} from '@/components/ui/form';
import { Label } from '@/components/ui/label';
import {
  Popover,
  PopoverContent,
  PopoverTrigger
} from '@/components/ui/popover';
import { ResponseHospitalOperationHoursSchema } from '@/domain/hospital/schema/hospital-operation-hours';
import {
  HospitalOperatingHour,
  hospitalOperatingHourSchema
} from '@/domain/hospital/schema/put-hospital-operation-hours';
import { cn } from '@/lib/utils';
import { zodResolver } from '@hookform/resolvers/zod';
import React from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import { transformToAmPmTime } from '../utils/utils';

interface OperationTimePopoverProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSubmit: (values: HospitalOperatingHour) => void;
  hospitalOperationData: ResponseHospitalOperationHoursSchema;
  selectedDayType: 'DAY' | 'WEEK' | null;
}

export const HospitalOperationTimePopover = ({
  open,
  onOpenChange,
  onSubmit,
  selectedDayType,
  hospitalOperationData
}: OperationTimePopoverProps) => {
  // 선택된 요일에 맞는 운영 시간 데이터 가져오기
  const selectedHours = hospitalOperationData.find(
    (data) => data.dayOfWeek === selectedDayType
  );

  // useForm 초기화
  const form = useForm<HospitalOperatingHour>({
    resolver: zodResolver(hospitalOperatingHourSchema),
    defaultValues: {
      openTime: selectedHours
        ? transformToAmPmTime(selectedHours.openTime) || ''
        : '',
      closeTime: selectedHours
        ? transformToAmPmTime(selectedHours.closeTime) || ''
        : ''
    }
  });

  // selectedDayType 또는 open 상태 변경 시 폼 리셋
  React.useEffect(() => {
    if (!open || !selectedDayType) {
      form.reset({
        openTime: '',
        closeTime: ''
      });
      return;
    }

    form.reset({
      openTime: selectedHours
        ? transformToAmPmTime(selectedHours.openTime) || ''
        : '',
      closeTime: selectedHours
        ? transformToAmPmTime(selectedHours.closeTime) || ''
        : ''
    });
  }, [open, selectedDayType, selectedHours, form]);

  const handleSubmit = form.handleSubmit((values) => {
    onSubmit(values);
    onOpenChange(false); // 제출 후 팝오버 닫기
    form.reset({
      openTime: '',
      closeTime: ''
    }); // 제출 후 폼 리셋
  });

  return (
    <Popover open={open} onOpenChange={onOpenChange}>
      <PopoverTrigger asChild>
        {/* hidden trigger - we're controlling popover externally */}
        <div className='opacity-0 pointer-events-none pt-8'></div>
      </PopoverTrigger>
      <PopoverContent className='w-[250px]' align='center'>
        <FormProvider {...form}>
          <form onSubmit={handleSubmit} className='space-y-3'>
            <span className='text-sm font-bold ml-1 underline underline-offset-2'>
              {selectedDayType === 'DAY' ? '평일' : '토요일'}
            </span>
            <FormField
              name='openTime'
              control={form.control}
              render={({ field }) => {
                return (
                  <FormItem>
                    <Label className='text-sm pl-1'>시작시간</Label>
                    <FormControl>
                      <TimePicker
                        value={field.value || ''}
                        onChange={(value) => {
                          field.onChange(value || '');
                        }}
                      />
                    </FormControl>
                    <FormMessage
                      className={cn(
                        'text-xs pt-1',
                        form.formState.errors.openTime && 'text-red-600'
                      )}
                    />
                  </FormItem>
                );
              }}
            />
            <FormField
              name='closeTime'
              control={form.control}
              render={({ field }) => {
                return (
                  <FormItem>
                    <Label className='text-sm pl-1'>종료시간</Label>
                    <FormControl>
                      <TimePicker
                        value={field.value || ''}
                        onChange={(value) => {
                          field.onChange(value || '');
                        }}
                      />
                    </FormControl>
                    <FormMessage
                      className={cn(
                        'text-xs pt-1',
                        form.formState.errors.closeTime && 'text-red-600'
                      )}
                    />
                  </FormItem>
                );
              }}
            />
            <Button
              type='submit'
              className='w-full hover:bg-[#8C1E22] text-white bg-[#770e11]'>
              저장
            </Button>
          </form>
        </FormProvider>
      </PopoverContent>
    </Popover>
  );
};
