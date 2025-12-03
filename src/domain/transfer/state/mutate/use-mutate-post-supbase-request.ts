import { createMutateKey } from '@/tanstack-query-key/mutatekey-factory';
import { useMutation } from '@tanstack/react-query';
import { supabaseTransferRequest } from '../../service/transfer-supabase-service';

export const useMutatePostSupbaseRequest = () => {
  return useMutation({
    mutationKey: createMutateKey.transfer.request(),
    mutationFn: supabaseTransferRequest,
    onError: (error) => {
      console.error('useMutatePostSupbaseRequest', error);
    }
  });
};
