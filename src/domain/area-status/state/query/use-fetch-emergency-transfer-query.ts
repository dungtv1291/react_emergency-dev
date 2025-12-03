import { useQuery } from '@tanstack/react-query';
import { fetchEmergencyTransferQueryOption } from './options/fetch-emergency-transfer-query-option';

export const useFetchEmergencyTransferQuery = () => {
  return useQuery({
    ...fetchEmergencyTransferQueryOption(),
    throwOnError: (error) => {
      console.log('error', error);
      return false;
    },
    staleTime: 0,
    gcTime: 0
  });
}; 