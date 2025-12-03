import { Skeleton } from '@/components/ui/skeleton';
import { paramedicListSchema } from '@/global-schema/prmd/prmd-schema';
import { GlobalAlertDialogProps } from '@/global-state/types/global-alert-dialog';
import { CaseDetailComment } from '@/pages/community/case/components/case-detail-comment';
import { CaseCommentForm } from '../form/case-comment-form/case-comment-form';
import { CaseHospitalDetailForm } from '../form/case-hospital-detail-form/case-hospital-detail-form';
import { caseDetailSchema } from '../schema/case-detail-schema';
import { useFetchCaseHospitalDetailQuery } from '../state/query/use-fetch-case-hospital-detail-query';
import { useFetchPrmdListQuery } from '../state/query/use-fetch-prmd-list-query';
import { Separator } from '@/components/ui/separator';
import { AlertDialogCancel } from '@/components/ui/alert-dialog';
interface AlertCaseHospitalDetailProps extends GlobalAlertDialogProps {
  caseId: string;
  onEnabledChange: (value: boolean) => void;
}
export const AlertCaseHospitalDetail = ({
  caseId,
  onEnabledChange,
  id: alertDialogId
}: AlertCaseHospitalDetailProps) => {
  const { data, isLoading, isError } = useFetchCaseHospitalDetailQuery({
    caseId
  });
  const {
    data: prmdList,
    isLoading: isPrmdListLoading,
    isError: isPrmdListError
  } = useFetchPrmdListQuery({
    enabled: !!data?.caseId
  });
  if (isLoading || isPrmdListLoading)
    return <Skeleton className='w-full h-full' />;
  if (isError || isPrmdListError) return <div>Error</div>;
  const validatedData = caseDetailSchema.parse(data);

  const validatedOptionList = paramedicListSchema.parse(
    prmdList?.emergencyParamedicList
  );
  return (
    <div className='flex flex-col gap-3'>
      <CaseHospitalDetailForm
        caseDetail={validatedData}
        prmdList={validatedOptionList}
        alertDialogId={alertDialogId}
        onEnabledChange={onEnabledChange}
      />
      <div className='flex gap-3'>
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
