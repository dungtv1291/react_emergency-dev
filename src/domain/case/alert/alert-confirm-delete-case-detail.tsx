import { AlertDialogAction } from '@/components/ui/alert-dialog';
import { Button } from '@/components/ui/button';
import { closeGlobalAlertDialog } from '@/global-state/store/use-glabal-alert-dialog';
import { GlobalAlertDialogProps } from '@/global-state/types/global-alert-dialog';
import { caseDetailDeleteSchema } from '../schema/case-detail-delete-schema';
import { CaseDetailSchema } from '../schema/case-detail-schema';
import { useMutateDeleteCaseDetail } from '../state/mutate/use-mutate-delete-case-detail';

interface AlertConfirmDeleteCaseDetailProps extends GlobalAlertDialogProps {
  caseDetail: CaseDetailSchema;
  detailAlertDialogId?: string;
  onEnabledChange: (value: boolean) => void;
}
export const AlertConfirmDeleteCaseDetail = ({
  caseDetail,
  id: alertDialogId,
  detailAlertDialogId,
  onEnabledChange
}: AlertConfirmDeleteCaseDetailProps) => {
  const validatedData = caseDetailDeleteSchema.strip().parse(caseDetail);
  const { mutate: mutateDeleteCaseDetail } =
    useMutateDeleteCaseDetail(onEnabledChange);

  //
  const onDeleteCaseDetail = () => {
    mutateDeleteCaseDetail(validatedData, {
      onSuccess: () => {
        closeGlobalAlertDialog(alertDialogId);
        closeGlobalAlertDialog(detailAlertDialogId);
      }
    });
  };
  return (
    <div className='flex flex-col justify-center gap-8 items-center'>
      <p>이 게시물을 삭제하시겠습니까?</p>
      <div className='flex gap-4 w-full'>
        <AlertDialogAction className='dark:text-gray-300 w-full bg-[#666666] hover:bg-[#888888] h-8'>
          취소
        </AlertDialogAction>
        <Button
          onClick={onDeleteCaseDetail}
          className='bg-transparent border border-[#777777] hover:bg-[#202020] dark:text-gray-300 w-full h-8'>
          확인
        </Button>
      </div>
    </div>
  );
};
