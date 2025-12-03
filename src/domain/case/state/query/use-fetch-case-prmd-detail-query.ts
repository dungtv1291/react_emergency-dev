import { useQuery } from '@tanstack/react-query';
import { fetchCasePrmdDetailQueryOptions } from './options/fetch-case-prmd-detail-query-option';

export const useFetchCasePrmdDetailQuery = ({ caseId }: { caseId: string }) => {
  return useQuery({
    ...fetchCasePrmdDetailQueryOptions({ caseId }),
    enabled: !!caseId
  });
};
