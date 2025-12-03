import { Button, ButtonProps } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface BedDialogActionProps extends ButtonProps {
  dialogId?: string;
  patientId?: string;
  onClear: () => void;
  onSave: () => void;
  onClose?: (id?: string) => void;
  onExit: () => void;
}
export const BedDialogAction = ({
  className,
  patientId,
  onClear,
  onExit,
  onSave
}: BedDialogActionProps) => {
  return (
    <>
      <div className='flex gap-2 items-center'>
        {patientId && (
          <Button
            className='h-8 w-12 bg-transparent border border-[#666666] dark:text-[#AAAAAA] hover:bg-red-800 hover:dark:text-white'
            onClick={onExit}>
            퇴실
          </Button>
        )}
        <Button
          className='h-8 w-12 bg-transparent border border-[#666666] dark:text-[#AAAAAA] hover:bg-red-800 hover:dark:text-white'
          onClick={onClear}>
          삭제
        </Button>
      </div>
      <div className={cn('flex gap-3 items-center order-3', className)}>
        <Button
          className='bg-[#8C1E22] hover:bg-red-900 text-white h-8 w-12'
          onClick={() => {
            onSave();
          }}>
          저장
        </Button>
      </div>
    </>
  );
};
