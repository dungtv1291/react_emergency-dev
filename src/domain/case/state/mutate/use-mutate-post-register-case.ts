import { createQueryKey } from '@/tanstack-query-key/queryKey-factory';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { postRegisterCase } from '../../service/case-service';

export const useMutatePostRegisterCase = (
  onEnabledChange: (value: boolean) => void
) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: postRegisterCase,
    onSuccess: () => {
      onEnabledChange(true);
      queryClient.invalidateQueries({
        queryKey: createQueryKey.case.all()
      });
    }
  });
};
