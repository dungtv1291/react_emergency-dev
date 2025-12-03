import { createQueryKey } from '@/tanstack-query-key/queryKey-factory';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { deleteCase } from '../../service/case-service';

export const useMutateDeleteCaseDetail = (
  onEnabledChange: (value: boolean) => void
) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: deleteCase,
    onSuccess: () => {
      toast.success('사례관리 삭제 성공', {
        position: 'top-center'
      });
      onEnabledChange(true);
      queryClient.invalidateQueries({ queryKey: createQueryKey.case.all() });
    },
    onError: () => {
      toast.error('사례관리 삭제 실패', {
        position: 'top-center'
      });
    }
  });
};
