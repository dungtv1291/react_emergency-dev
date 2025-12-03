import { useQuery } from '@tanstack/react-query';
import { fetchEmergencyQueryOption } from './options/fetch-emergency-query-option';

interface UseFetchEmergencyQueryProps {
  searchTime: string;
}

export const useFetchEmergencyQuery = ({ searchTime }: UseFetchEmergencyQueryProps) => {
  return useQuery({
    ...fetchEmergencyQueryOption({ searchTime }),
    throwOnError: (error) => {
      console.log('error', error);
      return false;
    },
    enabled: !!searchTime,
    staleTime: 0,
    gcTime: 0
  });
};