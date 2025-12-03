import { useMutation } from '@tanstack/react-query';
import { transferMutateUpdateTransferRequest } from '../../service/transfer-mutate-server-service';

export const useMutatePutTransferRequestConfirmedHospital = () => {
  return useMutation({
    mutationFn: transferMutateUpdateTransferRequest,
    onError: (error) => {
      console.error('useMutatePutTransferRequestConfirmedHospital', error);
    }
  });
};
