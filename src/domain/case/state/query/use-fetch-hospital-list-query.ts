import { globalHospitalQueryOption } from '@/global-state/query/options/use-global-option';
import { useQuery } from '@tanstack/react-query';
interface UseFetchHospitalListQueryProps {
  enabled: boolean;
}
export const useFetchHospitalListQuery = ({
  enabled
}: UseFetchHospitalListQueryProps) => {
  return useQuery({
    ...globalHospitalQueryOption,
    enabled,
    staleTime: 0,
    gcTime: 0
  });
};
