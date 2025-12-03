import { useQuery } from '@tanstack/react-query';
import { fetchCaseHospitalDetailQueryOptions } from './options/fetch-case-hospital-detail-query-option';

export const useFetchCaseHospitalDetailQuery = ({
  caseId
}: {
  caseId: string;
}) => {
  return useQuery({
    ...fetchCaseHospitalDetailQueryOptions({ caseId }),
    enabled: !!caseId,
    throwOnError: (err) => {
      console.log('🚀 ~ err:', err);
      return true;
    },
    staleTime: 0,
    gcTime: 0,
    refetchInterval: false,
    refetchOnWindowFocus: false,
    retry: false,
    retryOnMount: false
  });
};
