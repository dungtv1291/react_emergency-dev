import { Button } from '@/components/ui/button';
import { ResourceAlertMessage } from '@/domain/resource/types/global-resource-type';
import { openGlobalDialog } from '@/global-state/store/use-global-dialog-store';
import { cn } from '@/lib/utils';
import { AvailableScheduleForm } from '../../modal/form/disease-form';
interface ResourceLeafRowToolbarProps extends React.ComponentProps<'div'> {
  className?: string;
  mutateId: string;
  templateId: string;
  alertMessage: ResourceAlertMessage;
}
export const ResourceLeafRowToolbar = ({
  mutateId,
  templateId,
  className,
  alertMessage,
  ...props
}: ResourceLeafRowToolbarProps) => {
  return (
    <div
      className={cn('flex items-start justify-between pt-3', className)}
      {...props}>
      <div className='dark:text-[#969696] text-sm'>가용시간</div>
      <Button
        className='p-0 items-start hover:bg-transparent'
        variant={'ghost'}
        onClick={() =>
          openGlobalDialog(AvailableScheduleForm, {
            templateId,
            mutateId,
            alertMessage,
            dialogContentProps: {
              className: cn(
                'max-w-[340px]',
                'flex flex-col',
                // 닫기 버튼 스타일
                '[&>button]:mt-2 [&>button]:bg-[#CCCCCC] [&>button]:opacity-20 [&>button]:rounded-full [&>button]:w-5 [&>button]:h-5 [&>button]:text-black [&>button]:px-[2px] [&>button]:text-center'
              )
            }
          })
        }>
        <img
          src='/patient/images/alarm.png'
          alt='알람'
          className='w-5 h-5 mt-1 mr-1'
        />
      </Button>
    </div>
  );
};
