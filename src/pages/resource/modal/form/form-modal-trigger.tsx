import { Button } from '@/components/ui/button';
import { ResponseResourceDetailSchema } from '@/global-schema/resource/disease-detail-schema';
import { openGlobalDialog } from '@/global-state/store/use-global-dialog-store';
import { cn } from '@/lib/utils';
import React from 'react';
import { AvailableScheduleForm } from './disease-form';

interface FormTriggerProps extends React.ComponentProps<'div'> {
  data: ResponseResourceDetailSchema;
  className?: string;
  mutateId: string;
}
export const FormModalTrigger = ({
  className,
  data,
  mutateId,
  ...props
}: FormTriggerProps) => {
  console.log(data, 'data');
  const templateId = data[0] ? data[0].templateId : '';

  return (
    <div
      className={cn('flex items-start justify-between pr-3', className)}
      {...props}>
      <div className='dark:text-[#969696] text-sm'>가용 시간</div>
      <Button
        className='p-0 items-start hover:bg-transparent'
        variant={'ghost'}
        onClick={() =>
          openGlobalDialog(AvailableScheduleForm, {
            templateId,
            mutateId,
            dialogContentProps: {
              className: cn(
                'max-w-[340px]',
                // 닫기 버튼 스타일
                '[&>button]:mt-2 [&>button]:bg-[#CCCCCC] [&>button]:opacity-20 [&>button]:rounded-full [&>button]:w-5 [&>button]:h-5 [&>button]:text-black [&>button]:px-[2px] [&>button]:text-center'
              )
            }
          })
        }>
        <img
          src='/patient/images/alarm.png'
          alt='알람'
          className='w-5 h-5 mt-1'
        />
      </Button>
    </div>
  );
};
