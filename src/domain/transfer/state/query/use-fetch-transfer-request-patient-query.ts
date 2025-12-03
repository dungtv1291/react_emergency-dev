import { useQuery, UseQueryOptions } from '@tanstack/react-query';
import { TransferRequestSchema } from '../../schema/transfer-patient-fetch-schema';
import { transferRequestPatientQueryOption } from './options/fetch-transfer-request-patient-option';

export const useFetchTransferRequestPatientQuery = (
  transferPatientId: string,
  props?: UseQueryOptions<TransferRequestSchema>
) => {
  return useQuery<TransferRequestSchema>({
    ...transferRequestPatientQueryOption(transferPatientId),
    staleTime: 0,
    gcTime: 0,
    throwOnError: (error, _) => {
      console.error('useFetchTransferPatientQuery', error);
      return false;
    },
    refetchOnMount: false,
    refetchOnReconnect: false,
    refetchOnWindowFocus: false,
    refetchInterval: false,
    ...props
  });
};
