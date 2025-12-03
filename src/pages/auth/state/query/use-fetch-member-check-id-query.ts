import { useQuery } from '@tanstack/react-query';
import { memberCheckIdQueryOption } from './options/fetch-member-check-id-query-option';

export const useFetchMemberCheckIdQuery = (memberId?: string) => {
  return useQuery({
    ...memberCheckIdQueryOption(memberId),
    enabled: !!memberId,
    staleTime: 0,
    gcTime: 0,
    refetchOnWindowFocus: false,
    refetchOnMount: false,
    refetchOnReconnect: false,
    refetchIntervalInBackground: false
  });
};
