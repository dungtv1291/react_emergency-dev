import { createQueryKey } from '@/tanstack-query-key/queryKey-factory';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { CASE_MAIN_CASE_TYPE } from '../../const/const-case-main';
import { caseCommentService } from '../../service/case-service';

interface UseMutatePutCaseReplyProps {
  caseType: CASE_MAIN_CASE_TYPE;
  caseId: string;
}
export const useMutatePutCaseReply = ({
  caseType,
  caseId
}: UseMutatePutCaseReplyProps) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: caseCommentService.putCaseComment,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: createQueryKey.case.reply(caseType, caseId)
      });
    },
    onError: (error) => {
      console.error('putCaseReply error', error);
      toast.error('댓글 수정에 실패했습니다.');
    }
  });
};
