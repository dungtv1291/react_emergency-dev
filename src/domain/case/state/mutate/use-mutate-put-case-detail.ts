import { createQueryKey } from '@/tanstack-query-key/queryKey-factory';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { putUpdateCase } from '../../service/case-service';

export const useMutatePutCaseDetail = (
  onEnabledChange: (value: boolean) => void
) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: putUpdateCase,
    onMutate: () => {},
    onSuccess: () => {
      toast.success('사례가 수정되었습니다.', {
        position: 'top-center'
      });
      onEnabledChange(true);
      queryClient.invalidateQueries({
        queryKey: createQueryKey.case.all()
      });
    },
    onError: () => {
      toast.error('사례 수정에 실패했습니다.', {
        position: 'top-center'
      });
    }
  });
};
