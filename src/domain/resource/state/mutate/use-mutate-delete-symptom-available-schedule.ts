import { createQueryKey } from '@/tanstack-query-key/queryKey-factory';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { deleteSymptomAvailableSchedule } from '../../service/resource-mutate-server-service';

const RESOURCE_QUERY_KEY = createQueryKey.resource.symptom();

export const useMutateDeleteSymptomAvailableSchedule = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: deleteSymptomAvailableSchedule,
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
      console.error('useMutateDeleteSymptomAvailableSchedule error : ', error);
    }
  });
};
