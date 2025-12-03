import { useQuery } from '@tanstack/react-query';
import { fetchEmergencyPrmdStatusQueryOption } from './options/fetch-emergency-prmd-status-query-option';

export const useFetchEmergencyPrmdStatusQuery = (id: string) => {
  return useQuery({
    ...fetchEmergencyPrmdStatusQueryOption(id),
    throwOnError: (error) => {
      console.log('error', error);
      return false;
    },
    staleTime: 0,
    gcTime: 0,
    enabled: !!id
  });
}; 