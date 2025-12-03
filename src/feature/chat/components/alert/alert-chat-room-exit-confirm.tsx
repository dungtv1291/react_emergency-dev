import { Button } from '@/components/ui/button';
import { closeGlobalAlertDialog } from '@/global-state/store/use-glabal-alert-dialog';
import { GlobalAlertDialogProps } from '@/global-state/types/global-alert-dialog';

interface AlertChatRoomExitConfirmProps extends GlobalAlertDialogProps {
  onConfirm: () => void;
}

export const AlertChatRoomExitConfirm = ({
  onConfirm
}: AlertChatRoomExitConfirmProps) => {
  return (
    <div
      className='flex flex-col justify-center items-center gap-2 dark:text-gray-300 text-sm px-4 py-3'
      onMouseDown={(e) => {
        e.preventDefault();
      }}>
      <div className='text-center mb-2 text-[#F7F7F7] font-semibold'>
        <div>채팅방을 나간 후에는</div>
        <div className='my-1'>대화를 되돌릴 수 없습니다.</div>
        <div >그래도 나가시겠습니까?</div>
      </div>
      <div className='flex justify-center gap-2 w-full mt-3'>
        <Button
          className='bg-[#666666] hover:bg-[#515050] text-white'
          variant={'outline'}
          onClick={() => {
            closeGlobalAlertDialog();
          }}>
          취소
        </Button>
        <Button
          variant={'outline'}
          className='bg-transparent border border-[#777777] text-white hover:bg-[#181717]'
          onClick={() => {
            closeGlobalAlertDialog();
            onConfirm();
          }}>
          확인
        </Button>
      </div>
    </div>
  );
};
