import { Skeleton } from '@/components/ui/skeleton';
import { responseGlobalHospitalListSchema } from '@/global-schema/global-comm-list/global-hospital-schema';
import { GlobalAlertDialogProps } from '@/global-state/types/global-alert-dialog';
import { CaseDetailComment } from '@/pages/community/case/components/case-detail-comment';
import { CaseCommentForm } from '../form/case-comment-form/case-comment-form';
import { CasePrmdDetailForm } from '../form/case-prmd-detail-form/case-prmd-detail-form';
import { caseDetailSchema } from '../schema/case-detail-schema';
import { useFetchCasePrmdDetailQuery } from '../state/query/use-fetch-case-prmd-detail-query';
import { useFetchHospitalListQuery } from '../state/query/use-fetch-hospital-list-query';
import { Separator } from '@/components/ui/separator';
import { AlertDialogCancel } from '@/components/ui/alert-dialog';
interface AlertCasePrmdDetailProps extends GlobalAlertDialogProps {
  caseId: string;
  onEnabledChange: (value: boolean) => void;
}
export const AlertCasePrmdDetail = ({
  caseId,
  onEnabledChange,
  id: alertDialogId
}: AlertCasePrmdDetailProps) => {
  const { data, isLoading, isError } = useFetchCasePrmdDetailQuery({
    caseId
  });

  const {
    data: hospitalList,
    isLoading: isHospitalListLoading,
    isError: isHospitalListError
  } = useFetchHospitalListQuery({
    enabled: !!data?.caseId
  });
  if (isLoading || isHospitalListLoading)
    return <Skeleton className='w-full h-full' />;
  if (isError || isHospitalListError) return <div>Error</div>;
  const validatedData = caseDetailSchema.parse(data);
  const validatedHospitalList =
    responseGlobalHospitalListSchema.parse(hospitalList);
  return (
    <div className='flex flex-col gap-3'>
      <CasePrmdDetailForm
        caseDetail={validatedData}
        hospitalList={validatedHospitalList.emergencyHospitalList}
        alertDialogId={alertDialogId}
        onEnabledChange={onEnabledChange}
      />

      <div className='flex gap-3'>
        {/* 댓글등록 입력폼 */}
        {validatedData.commentable && (
          <>
            <CaseCommentForm
              caseType={validatedData.caseType}
              caseId={validatedData.caseId}
            />
            <Separator orientation='vertical' className=' bg-[#494949] mt-1' />
          </>
        )}
        <CaseDetailComment
          caseType={validatedData.caseType}
          caseId={validatedData.caseId}
        />
      </div>
      <div className='flex justify-end'>
        <AlertDialogCancel asChild>
          <button className='h-2 w-14 px-2 rounded-md bg-[#131516] text-white text-right'>
            닫기
          </button>
        </AlertDialogCancel>
      </div>
    </div>
  );
};
