import { useQuery } from '@tanstack/react-query';
import { fetchCaseListCountQueryOptions } from './options/fetch-case-list-count-query-option';
interface UseFetchSearchCaseCountQueryProps {
  pageParam: number;
  recordCountPerPage: number;
  caseType: string;
  searchCondition: string;
  searchKeyword: string;
  enabled: boolean;
  startDate: string;
  endDate: string;
}

export const useFetchSearchCaseCountQuery = ({
  pageParam,
  recordCountPerPage,
  caseType,
  searchCondition,
  searchKeyword,
  enabled,
  startDate,
  endDate
}: UseFetchSearchCaseCountQueryProps) => {
  return useQuery({
    ...fetchCaseListCountQueryOptions({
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
