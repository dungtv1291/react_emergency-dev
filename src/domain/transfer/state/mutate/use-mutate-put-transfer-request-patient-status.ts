import { useMutation } from '@tanstack/react-query';
import { transferMutateChangePatientReferStatus } from '../../service/transfer-mutate-server-service';

export const useMuateTransferRequestPatientReferStatus = () => {
  return useMutation({
    mutationFn: transferMutateChangePatientReferStatus,

    onError: (error) => {
      console.error('useMuateTransferRequestPatientReferStatus', error);
    }
  });
};
