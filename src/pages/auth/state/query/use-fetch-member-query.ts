import { useQuery } from '@tanstack/react-query';
import { memberQueryOption } from './options/fetch-member-query-option';

export const useFetchMemberQuery = () => {
  return useQuery({
    ...memberQueryOption(),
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
