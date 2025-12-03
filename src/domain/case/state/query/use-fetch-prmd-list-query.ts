import { globalPrmdFetchOption } from '@/global-state/query/options/global-prmd-fetch-option';
import { useQuery } from '@tanstack/react-query';
interface UseFetchPrmdListQueryProps {
  enabled: boolean;
}
export const useFetchPrmdListQuery = ({
  enabled
}: UseFetchPrmdListQueryProps) => {
  return useQuery({
    ...globalPrmdFetchOption,
    enabled,
    staleTime: 0,
    gcTime: 0
  });
};
