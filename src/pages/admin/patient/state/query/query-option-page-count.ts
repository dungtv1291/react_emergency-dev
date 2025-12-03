import {
  keepPreviousData,
  QueryFunctionContext,
  queryOptions
} from '@tanstack/react-query';
import { transferPatientPageCount } from '../../schema/page-count';
import {
  PAGE_COUNT_QUERY_KEY,
  TRANSFER_PATIENT_QUERY_KEY
} from '@/tanstack-query-key/admin-transfer-patient-key';
import { ADMIN_PATIENT_COUNT_API_URL } from '@/routes/constant';
import { authFetch } from '@/api/authService';
type PageCountQueryKey = [
  'transfer-patient',
  'page-count',
  string,
  string,
  string
];
interface QueryOption {
  searchKeyword?: string;
  startDate: string;
  endDate: string;
}
const getRoutCount = async ({
  queryKey
}: QueryFunctionContext<PageCountQueryKey>) => {
  const [_key, _pageCount, startDate, endDate, q] = queryKey;
  const param = new URLSearchParams({
    searchKeyword: '',
    startDate,
    endDate
  });
  if (q !== 'init') {
    param.set('searchKeyword', q);
  }

  const url = `${ADMIN_PATIENT_COUNT_API_URL}?${param.toString()}`;

  try {
    const res = await authFetch(url, {
      method: 'GET'
    });
    const validatedData = transferPatientPageCount.parse(res);
    return validatedData;
  } catch (err) {
    throw err;
  }
};
export const pageCountqueryOption = ({
  searchKeyword,
  startDate,
  endDate
}: QueryOption) => {
  return queryOptions({
    queryKey: [
      TRANSFER_PATIENT_QUERY_KEY,
      PAGE_COUNT_QUERY_KEY,
      startDate,
      endDate,
      searchKeyword ?? 'init'
    ],
    queryFn: getRoutCount,
    placeholderData: keepPreviousData,
    staleTime: 0,
    gcTime: 0,
    refetchInterval: false,
    refetchOnWindowFocus: false,
    retry: false,
    retryOnMount: false
  });
};
