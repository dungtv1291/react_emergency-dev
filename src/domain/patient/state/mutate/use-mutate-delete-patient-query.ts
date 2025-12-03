import { createQueryKey } from '@/tanstack-query-key/queryKey-factory';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { deletePatient } from '../../service/patient-server-service';

export const useMutateDeletePatientQuery = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: deletePatient,
    onMutate: async () => {
      await queryClient.cancelQueries({
        queryKey: createQueryKey.patient.all()
      });
    },
    onSuccess: () => {},
    onError: (error) => {
      console.error('Error useMutateDeletePatientQuery:', error);
    }
  });
};
