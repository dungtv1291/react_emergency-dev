import { useQuery } from '@tanstack/react-query';
import { pageCountqueryOption } from './query-option-page-count';

interface FetchPatientCountQueryProps {
  searchKeyword?: string;
  startDate: string;
  endDate: string;
}

export const useFetchPageCountQuery = ({
  searchKeyword,
  startDate,
  endDate
}: FetchPatientCountQueryProps) => {
  return useQuery({
    ...pageCountqueryOption({ searchKeyword, startDate, endDate })
  });
};
