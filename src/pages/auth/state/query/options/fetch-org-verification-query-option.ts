import { createQueryOptions } from '@/global-state/query/create-query-option/create-query-option';
import { CreateQueryOptions } from '@/global-state/types/global-create-query-options';
import {
  SignupOrgVerificationResponseSchema,
  signupOrgVerificationSchema
} from '@/pages/auth/schema/signup-org-verification-form-schema';
import { SIGNUP_SERVER_URL } from '@/routes/constant';
import { createQueryKey } from '@/tanstack-query-key/queryKey-factory';

const getOrgCodeId = async <T>({ queryKey, schema }: CreateQueryOptions<T>) => {
  const [_key, __endPoint, joinCode, joinType] = queryKey;

  let query: URLSearchParams | undefined;
  if (typeof joinCode === 'string' && typeof joinType === 'string') {
    query = new URLSearchParams({
      joinCode,
      joinType
    });
  }
  try {
    const res = await fetch(
      `${SIGNUP_SERVER_URL}/${__endPoint}?${query?.toString()}`,
      {
        method: 'GET'
      }
    );

    if (!res.ok) throw new Error('조직 코드 발송 요청 실패');
    const result = await res.json();
    return schema.parse(result);
  } catch (err) {
    throw err;
  }
};

export const orgCodeIdQueryOption = (
  joinCode: string | null,
  joinType: string | null
) =>
  createQueryOptions<SignupOrgVerificationResponseSchema>({
    schema: signupOrgVerificationSchema.responseOrgVerification,
    queryKey:
      joinCode && joinType
        ? createQueryKey.auth.checkJoinCode(joinCode, joinType)
        : [],
    fn: getOrgCodeId
  });
