import { createQueryKey } from '@/tanstack-query-key/queryKey-factory';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { updateHospitalOperationHours } from '../../service/hospital-mutate-service';

export const useMutateHospitalOperating = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: updateHospitalOperationHours,
    onSuccess: (_, __) => {
      queryClient.invalidateQueries({
        queryKey: createQueryKey.hospital.operationHours()
      });
    }
  });
};
