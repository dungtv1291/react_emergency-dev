import { useQuery } from '@tanstack/react-query';
import { fetchMembershipListQueryOption } from './option/fetch-membership-list-query-option';
import { MembershipListRequestSchema } from '@/domain/membership/schema/membership-list-shema';


export const useFetchMembershipListQuery = (params : MembershipListRequestSchema) => {
  return useQuery({
    ...fetchMembershipListQueryOption(params),
    throwOnError: (error) => {
      console.log('error', error);
      return false;
    },
    staleTime: 0,
    gcTime: 0
  });
};