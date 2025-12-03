import { useQuery } from '@tanstack/react-query';
import { TransferListSchema } from '../../schema/transfer-patient-fetch-schema';
import { transferRequestQueryOption } from './options/fetch-transfer-request-option';

export const useFetchTransferRequestQuery = (
  transferType?: 'EMERGENCY' | 'GENERAL' | '',
) => {
  return useQuery<TransferListSchema>({
    ...transferRequestQueryOption(transferType),
    staleTime: Infinity,
    gcTime: Infinity,
    throwOnError: (error, _) => {
      console.log(`전원현황의 전원요청 api에 따른 에러 : `, error);
      return false;
    }
  });
};
