import { authFetch } from '@/api/authService';
import { caseMainSchemaList } from '@/domain/case/schema/case-main-schema';
import { createQueryOptions } from '@/global-state/query/create-query-option/create-query-option';
import { CreateQueryOptions } from '@/global-state/types/global-create-query-options';
import { CASE_API_URL } from '@/routes/constant';
import { createQueryKey } from '@/tanstack-query-key/queryKey-factory';
interface GetCaseListProps {
  pageParam: number;
  recordCountPerPage: number;
  caseType: string;
  searchCondition: string;
  searchKeyword: string;
  startDate: string;
  endDate: string;
}
const getCaseList = async <T>({ queryKey, schema }: CreateQueryOptions<T>) => {
  const [
    _key,
    endPoint,
    pageParam,
    recordCountPerPage,
    caseType,
    searchCondition,
    searchKeyword,
    startDate,
    endDate
  ] = queryKey;
  const p = new URLSearchParams({
    pageNo: (pageParam as number).toString(),
    recordCountPerPage: (recordCountPerPage as number).toString(),
    caseType: caseType as string,
    searchCondition: searchCondition as string,
    searchKeyword: searchKeyword as string,
    startDate: startDate as string,
    endDate: endDate as string
  });
  const queryUrl = `${CASE_API_URL}/${endPoint}?${p.toString()}`;
  try {
    const res = await authFetch(queryUrl, {
      method: 'GET'
    });

    const validatedData = schema.parse(res);
    return validatedData;
  } catch (err) {
    throw err;
  }
};

export const fetchCaseListQueryOption = ({
  pageParam,
  recordCountPerPage,
  caseType,
  searchCondition,
  searchKeyword,
  startDate,
  endDate
}: GetCaseListProps) => {
  return createQueryOptions({
    queryKey: createQueryKey.case.list({
      pageParam,
      recordCountPerPage,
      caseType,
      searchCondition,
      searchKeyword,
      startDate,
      endDate
    }),
    fn: getCaseList,
    schema: caseMainSchemaList
  });
};
