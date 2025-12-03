import { useMutateDeleteSymptomAvailableSchedule } from '@/domain/resource/state/mutate/use-mutate-delete-symptom-available-schedule';

export const useMutateDeleteResourceSymptomDeleteDetail = () => {
  const mutation = useMutateDeleteSymptomAvailableSchedule();
  const handleMutate = (
    resourceDiseaseIds: { resourceDiseaseId: string }[],
    templateId: string
  ) => {
    console.log(resourceDiseaseIds);
    mutation.mutate(
      { resourceDiseaseIds, templateId },
      {
        // 성공, 실패 시 알림창
        // @todo sooner또는 toast ui로 변경
        // onSuccess: () => alert({ title: '삭제 완료!' }),
        // onError: () => alert({ title: '삭제 실패!' })
      }
    );
  };
  const mutateError = mutation.error;
  const mutateReset = mutation.reset;
  const mutateRetry = () => {
    if (mutation.variables) mutation.mutate(mutation.variables);
  };
  const isPending = mutation.isPending;
  return {
    handleMutate,
    mutateError,
    mutateReset,
    mutateRetry,
    isPending
  };
};
