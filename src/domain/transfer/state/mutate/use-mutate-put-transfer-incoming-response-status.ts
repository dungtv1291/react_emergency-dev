import { useMutation } from '@tanstack/react-query';
import { transferMutateIncomingTransferRequest } from '../../service/transfer-mutate-server-service';

export const useMutatePutTransferIncomingResponseStatus = () => {
  return useMutation({
    mutationFn: transferMutateIncomingTransferRequest,
    onError: (error) => {
      console.error('useMutatePutTransferIncomingResponseStatus', error);
    }
  });
};
