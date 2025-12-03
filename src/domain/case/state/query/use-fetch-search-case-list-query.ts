import { useQuery } from '@tanstack/react-query';
import { fetchCaseListQueryOption } from './options/fetch-case-list-query-option';
interface UseFetchSearchCaseListQueryProps {
  pageParam: number;
  recordCountPerPage: number;
  caseType: string;
  searchCondition: string;
  searchKeyword: string;
  enabled: boolean;
  startDate: string;
  endDate: string;
}
export const useFetchSearchCaseListQuery = ({
  pageParam,
  recordCountPerPage,
  caseType,
  searchCondition,
  searchKeyword,
  enabled,
  startDate,
  endDate
}: UseFetchSearchCaseListQueryProps) => {
  return useQuery({
    ...fetchCaseListQueryOption({
      pageParam,
      recordCountPerPage,
      caseType,
      searchCondition,
      searchKeyword,
      startDate,
      endDate
    }),
    throwOnError: (error) => {
      console.log('error', error);
      return false;
    },
    staleTime: 0,
    gcTime: 0,
    refetchInterval: false,
    refetchOnWindowFocus: false,
    retry: false,
    retryOnMount: false,
    enabled
  });
};
