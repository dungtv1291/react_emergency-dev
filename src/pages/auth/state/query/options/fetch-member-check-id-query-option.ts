import { createQueryOptions } from '@/global-state/query/create-query-option/create-query-option';
import { CreateQueryOptions } from '@/global-state/types/global-create-query-options';
import {
  SignupMemberCheckIdResponseSchema,
  signupMemberCheckIdSchema
} from '@/pages/auth/schema/signup-check-member-schema';
import { SIGNUP_SERVER_URL } from '@/routes/constant';
import { createQueryKey } from '@/tanstack-query-key/queryKey-factory';

const getMemberCheckIdQueryOption = async <T>({
  queryKey,
  schema
}: CreateQueryOptions<T>) => {
  const [_, __endPoint, memberId] = queryKey;

  try {
    const res = await fetch(
      `${SIGNUP_SERVER_URL}/${__endPoint}?id=${memberId}`,
      {
        method: 'GET'
      }
    );

    if (!res.ok) throw new Error('아이디 중복 확인 실패');
    const result = await res.json();
    return schema.parse(result);
  } catch (error) {
    console.error('아이디 중복 확인 실패', error);
    throw error;
  }
};
export const memberCheckIdQueryOption = (memberId?: string) =>
  createQueryOptions<SignupMemberCheckIdResponseSchema>({
    schema: signupMemberCheckIdSchema,
    queryKey: memberId ? createQueryKey.auth.checkMemberId(memberId) : [],
    fn: getMemberCheckIdQueryOption
  });
