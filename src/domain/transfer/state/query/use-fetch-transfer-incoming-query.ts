import { useQuery, UseQueryOptions } from '@tanstack/react-query';
import { TransferIncomingListSchema } from '../../schema/transfer-patient-fetch-schema';
import { transferIncomingQueryOption } from './options/fetch-transfer-incoming-option';

export const useFetchTransferIncomingQuery = (
  transferType?: 'EMERGENCY' | 'GENERAL' | '',
  props?: UseQueryOptions<TransferIncomingListSchema>
) => {
  return useQuery<TransferIncomingListSchema>({
    ...transferIncomingQueryOption(transferType),
    staleTime: Infinity,
    gcTime: Infinity,
    throwOnError: (error, _) => {
      console.log(`전원현황의 전원요청 api에 따른 에러 : `, error);
      return false;
    },
    ...props
  });
};
