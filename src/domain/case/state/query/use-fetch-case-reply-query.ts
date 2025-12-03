import { useQuery } from '@tanstack/react-query';
import { fetchCaseReplyQueryOptions } from './options/fetch-case-reply-query-option';
interface UseFetchCaseReplyQueryProps {
  caseType?: string;
  caseId?: string;
}
export const useFetchCaseReplyQuery = ({
  caseType,
  caseId
}: UseFetchCaseReplyQueryProps) => {
  return useQuery({
    ...fetchCaseReplyQueryOptions({ caseType, caseId }),
    enabled: !!caseType && !!caseId,
    throwOnError: (err) => {
      console.log('사례댓글조회 실패 ', err);
      return false;
    }
  });
};
