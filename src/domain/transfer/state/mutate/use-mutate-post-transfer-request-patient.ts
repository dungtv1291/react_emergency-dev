import { useMutation } from '@tanstack/react-query';
import { transferMutateCreateTransferRequest } from '../../service/transfer-mutate-server-service';

export const useMutatePostTransferRequestPatient = () => {
  return useMutation({
    mutationFn: transferMutateCreateTransferRequest,
    onError: (error) => {
      console.error('useMutatePostTransferRequestPatient', error);
    }
  });
};
