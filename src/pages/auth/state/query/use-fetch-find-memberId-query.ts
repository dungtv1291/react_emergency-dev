import { useQuery } from '@tanstack/react-query';
import { memberIdQueryOption } from './options/fetch-memberId-query-option';

export const useFetchFindMemberIdQuery = (phoneNumber?: string) => {
  return useQuery({
    ...memberIdQueryOption(phoneNumber),
    enabled: !!phoneNumber,
    throwOnError: (error) => {
      console.log(error);
      return true;
    },
    staleTime: 0,
    gcTime: 0,
    refetchOnWindowFocus: false,
    refetchOnMount: false,
    refetchOnReconnect: false,
    refetchIntervalInBackground: false
  });
};
