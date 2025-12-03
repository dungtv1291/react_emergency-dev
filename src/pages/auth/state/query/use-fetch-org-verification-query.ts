import { useQuery } from '@tanstack/react-query';
import { orgCodeIdQueryOption } from './options/fetch-org-verification-query-option';
interface UseFetchOrgVerificationQueryProps {
  joinCode: string | null;
  joinType: string | null;
  enabled?: boolean;
}
export const useFetchOrgVerificationQuery = ({
  joinCode,
  joinType,
  enabled
}: UseFetchOrgVerificationQueryProps) => {
  return useQuery({
    ...orgCodeIdQueryOption(joinCode, joinType),
    enabled: !!joinCode && !!joinType && enabled,
    staleTime: 0,
    gcTime: 0,
    refetchInterval: false,
    refetchOnMount: false,
    refetchOnReconnect: false,
    refetchOnWindowFocus: false,
    refetchIntervalInBackground: false,
    retry: false
  });
};
