import { createQueryKey } from '@/tanstack-query-key/queryKey-factory';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { CASE_MAIN_CASE_TYPE } from '../../const/const-case-main';
import { caseCommentService } from '../../service/case-service';

interface UseMutatePostCaseDetailCommentProps {
  caseType: CASE_MAIN_CASE_TYPE;
  caseId: string;
}
export const useMutatePostCaseDetailComment = ({
  caseType,
  caseId
}: UseMutatePostCaseDetailCommentProps) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: caseCommentService.postCaseComment,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: createQueryKey.case.reply(caseType, caseId)
      });

      toast.success('댓글 등록 완료', {
        position: 'top-center'
      });
    },
    onError: (error) => {
      console.log('댓글 등록 실패', error);
      toast.error('댓글 등록 실패', {
        position: 'top-center'
      });
    }
  });
};
