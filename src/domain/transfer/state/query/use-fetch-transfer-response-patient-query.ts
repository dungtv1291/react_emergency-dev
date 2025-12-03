import { useQuery, UseQueryOptions } from '@tanstack/react-query';
import { TransferIncomingSchema } from '../../schema/transfer-patient-fetch-schema';
import { transferResponsePatientQueryOption } from './options/fetch-transfer-response-patient-option';

export const useFetchTransferResponsePatientQuery = (
  transferPatientId: string,
  props?: UseQueryOptions<TransferIncomingSchema>
) => {
  return useQuery<TransferIncomingSchema>({
    staleTime: 0,
    gcTime: 0,
    throwOnError: (error, _) => {
      console.error('useFetchTransferResponsePatientQuery', error);
      return false;
    },
    refetchOnMount: false,
    refetchOnReconnect: false,
    refetchOnWindowFocus: false,
    refetchInterval: false,
    ...transferResponsePatientQueryOption(transferPatientId),
    ...props
  });
};
