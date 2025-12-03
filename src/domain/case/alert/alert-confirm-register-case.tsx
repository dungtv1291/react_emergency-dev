import { Button } from '@/components/ui/button';
import { closeGlobalAlertDialog } from '@/global-state/store/use-glabal-alert-dialog';
import { GlobalDialogProps } from '@/global-state/types/global-dialog';

interface AlertConfirmRegisterCaseProps extends GlobalDialogProps {
  onConfirm: () => void;
}
export const AlertConfirmRegisterCase = ({
  id: dialogId,
  onConfirm
}: AlertConfirmRegisterCaseProps) => {
  return (
    <div className='flex flex-col justify-center items-center gap-2 dark:text-gray-300 text-sm'>
      <h3>이 게시물을 등록하시겠습니까?</h3>
      <p>댓글이 달리면 수정할 수 없습니다.</p>
      <div className='flex gap-2 w-full mt-3'>
        <Button
          className='bg-[#666666] w-full hover:bg-[#515050]'
          variant={'outline'}
          onClick={() => {
            closeGlobalAlertDialog(dialogId);
          }}>
          취소
        </Button>
        <Button
          className='w-full'
          variant={'destructive'} onClick={onConfirm}>
          등록
        </Button>
      </div>
    </div>
  );
};
