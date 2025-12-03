import { authFetch } from '@/api/authService';
import { membershipListSchema, MembershipListRequestSchema } from '@/domain/membership/schema/membership-list-shema';
import { createQueryOptions } from '@/global-state/query/create-query-option/create-query-option';
import { CreateQueryOptions } from '@/global-state/types/global-create-query-options';
import { MEMBERSHIP_API_URL } from '@/routes/constant';
import { createQueryKey } from '@/tanstack-query-key/queryKey-factory';


const getMembershipListData = async <T>({
  queryKey,
  schema
}: CreateQueryOptions<T>) => {
  const [_key, endPoint, pageNo, recordCountPerPage, searchCondition, searchKeyword] = queryKey;
  const params = new URLSearchParams({
    pageNo: pageNo as string,
    recordCountPerPage: recordCountPerPage as string,
    searchCondition: searchCondition as string,
    searchKeyword: searchKeyword as string
  });
  
  try {
    const res = await authFetch(`${MEMBERSHIP_API_URL}/${endPoint}?${params.toString()}`, {
      method: 'GET'
    });

    const validatedData = schema.parse(res);
    return validatedData;
  } catch (err) {
    throw err;
  }
};

export const fetchMembershipListQueryOption = (params: MembershipListRequestSchema) => {
  const { pageNo, recordCountPerPage, searchCondition, searchKeyword } = params;
  return createQueryOptions({
    queryKey: createQueryKey.membership.list(pageNo, recordCountPerPage, searchCondition, searchKeyword),
    fn: getMembershipListData,
    schema: membershipListSchema
  });
}; 