import {
  PAGE_COUNT_QUERY_KEY,
  TRANSFER_PATIENT_LIST_KEY,
  TRANSFER_PATIENT_QUERY_KEY
} from '@/tanstack-query-key/admin-transfer-patient-key';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { ResponseTransferPatientListSchema } from '../../schema/transfer-patient';
import { ADMIN_PATIENT_API_URL } from '@/routes/constant';
import { authFetch } from '@/api/authService';

const deleteHistoryPatient = async (id: string) => {
  try {
    const response = await authFetch(`${ADMIN_PATIENT_API_URL}/${id}`, {
      method: 'DELETE',
      headers: {
        'Content-Type': 'application/json'
      }
    });
    return response;
  } catch (err) {
    throw err;
  }
};
const useDeleteHistoryPatient = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: deleteHistoryPatient,
    onMutate: async (id: string) => {
      Promise.all([
        queryClient.cancelQueries({
          queryKey: [TRANSFER_PATIENT_QUERY_KEY, TRANSFER_PATIENT_LIST_KEY]
        }),
        queryClient.cancelQueries({
          queryKey: [TRANSFER_PATIENT_QUERY_KEY, PAGE_COUNT_QUERY_KEY]
        })
      ]);

      const previousData =
        queryClient.getQueryData<ResponseTransferPatientListSchema>([
          TRANSFER_PATIENT_QUERY_KEY,
          TRANSFER_PATIENT_LIST_KEY
        ]);
      const previousPageCount = queryClient.getQueryData<number>([
        TRANSFER_PATIENT_QUERY_KEY,
        PAGE_COUNT_QUERY_KEY
      ]);

      queryClient.setQueryData<ResponseTransferPatientListSchema>(
        [TRANSFER_PATIENT_QUERY_KEY, TRANSFER_PATIENT_LIST_KEY],
        (oldData) => {
          if (!oldData) return oldData;
          return oldData.filter((patient) => patient.id !== id);
        }
      );

      queryClient.setQueryData<number>(
        [TRANSFER_PATIENT_QUERY_KEY, PAGE_COUNT_QUERY_KEY],
        (oldData) => {
          if (!oldData) return oldData;
          return oldData - 1;
        }
      );
      return { previousData, previousPageCount };
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [TRANSFER_PATIENT_QUERY_KEY, TRANSFER_PATIENT_LIST_KEY]
      });
      queryClient.invalidateQueries({
        queryKey: [TRANSFER_PATIENT_QUERY_KEY, PAGE_COUNT_QUERY_KEY]
      });
    },
    onError: (_, __, context) => {
      if (context?.previousData) {
        queryClient.setQueryData(
          [TRANSFER_PATIENT_QUERY_KEY, TRANSFER_PATIENT_LIST_KEY],
          context.previousData
        );

        queryClient.setQueryData(
          [TRANSFER_PATIENT_QUERY_KEY, PAGE_COUNT_QUERY_KEY],
          context.previousPageCount
        );
      }
    }
  });
};

export default useDeleteHistoryPatient;
