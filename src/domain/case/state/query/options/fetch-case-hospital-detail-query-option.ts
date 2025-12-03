import { authFetch } from '@/api/authService';
import { caseDetailSchema } from '@/domain/case/schema/case-detail-schema';
import { createQueryOptions } from '@/global-state/query/create-query-option/create-query-option';
import { CreateQueryOptions } from '@/global-state/types/global-create-query-options';
import { CASE_API_URL } from '@/routes/constant';
import { createQueryKey } from '@/tanstack-query-key/queryKey-factory';

const getCaseHospitalDetail = async <T>({
  queryKey,
  schema
}: CreateQueryOptions<T>) => {
  try {
    const [_, endPoint, caseId] = queryKey;
    const response = await authFetch(`${CASE_API_URL}/${endPoint}/${caseId}`);
    return schema.parse(response);
  } catch (err) {
    throw err;
  }
};

export const fetchCaseHospitalDetailQueryOptions = ({
  caseId
}: {
  caseId: string;
}) => {
  return createQueryOptions({
    queryKey: createQueryKey.case.hospitalDetail(caseId),
    fn: getCaseHospitalDetail,
    schema: caseDetailSchema
  });
};
