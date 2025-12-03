import { useQuery, UseQueryOptions } from '@tanstack/react-query';
import { ResponseTransferRequestAvailablePatientSchema } from '../../schema/transfer-request-available-patient-fetch-patient';
import { transferRequestAvailablePatientQueryOption } from './options/fetch-transfer-request-available-patient-query-option';

export const useFetchTransferRequestAvailablePatientQuery = (
  props?: UseQueryOptions<ResponseTransferRequestAvailablePatientSchema>
) => {
  return useQuery<ResponseTransferRequestAvailablePatientSchema>({
    ...transferRequestAvailablePatientQueryOption,
    refetchInterval: false,
    refetchOnWindowFocus: false,
    refetchOnMount: false,
    refetchOnReconnect: false,
    refetchIntervalInBackground: false,
    staleTime: 0,
    gcTime: 0,
    throwOnError: (error, _) => {
      console.log(`전원요청 가능한 환자 조회 api에 따른 에러 : `, error);
      return false;
    },
    ...props
  });
};
