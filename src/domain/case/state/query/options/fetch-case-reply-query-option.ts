import { authFetch } from '@/api/authService';
import { caseCommentListSchema } from '@/domain/case/schema/case-comment-schema';
import { createQueryOptions } from '@/global-state/query/create-query-option/create-query-option';
import { CreateQueryOptions } from '@/global-state/types/global-create-query-options';
import { CASE_API_URL } from '@/routes/constant';
import { createQueryKey } from '@/tanstack-query-key/queryKey-factory';

const getCaseReply = async <T>({ queryKey, schema }: CreateQueryOptions<T>) => {
  try {
    const [_, endPoint, caseType, caseId] = queryKey;
    const response = await authFetch(
      `${CASE_API_URL}/${endPoint}/${caseType}/${caseId}`
    );
    return schema.parse(response);
  } catch (err) {
    throw err;
  }
};

export const fetchCaseReplyQueryOptions = ({
  caseType,
  caseId
}: {
  caseType?: string;
  caseId?: string;
}) => {
  return createQueryOptions({
    queryKey:
      caseType && caseId ? createQueryKey.case.reply(caseType, caseId) : [],
    fn: getCaseReply,
    schema: caseCommentListSchema
  });
};
