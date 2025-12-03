import { createQueryKey } from '@/tanstack-query-key/queryKey-factory';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { deleteAvailableSchedule } from '../../service/resource-mutate-server-service';

const RESOURCE_QUERY_KEY = createQueryKey.resource.disease();

export const useMutateDeleteAvailableSchedule = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: deleteAvailableSchedule,
    onMutate: async ({}) => {
      await queryClient.cancelQueries({
        queryKey: RESOURCE_QUERY_KEY
      });
    },
    onSuccess: (_) => {
      queryClient.invalidateQueries({
        queryKey: RESOURCE_QUERY_KEY
      });
    },
    onError: (error) => {
      console.error('useMutateDeleteAvailableSchedule error : ', error);
    }
  });
};
