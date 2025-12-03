import { useQuery } from '@tanstack/react-query';
import { fetchEmergencyPrmdQueryOption } from './options/fetch-emergency-prmd-query-option';

export const useFetchEmergencyPrmdQuery = () => {
  return useQuery({
    ...fetchEmergencyPrmdQueryOption(),
    throwOnError: (error) => {
      console.log('error', error);
      return false;
    },
    staleTime: 0,
    gcTime: 0,
  });
}; 