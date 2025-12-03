import { createMutateKey } from '@/tanstack-query-key/mutatekey-factory';
import { useMutation } from '@tanstack/react-query';
import { supabaseTransferResponse } from '../../service/transfer-supabase-service';

/**
 * @description
 * 확정 병원 선택 시 확정 병원 정보를 저장하는 뮤테이션
 * @returns
 */
export const useMutatePostSupbaseResponse = () => {
  return useMutation({
    mutationKey: createMutateKey.transfer.request(),
    mutationFn: supabaseTransferResponse,
    onError: (error) => {
      console.error('useMutatePostSupbaseResponse', error);
    }
  });
};
