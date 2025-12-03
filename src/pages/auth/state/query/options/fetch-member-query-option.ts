import { createQueryOptions } from '@/global-state/query/create-query-option/create-query-option';
import { CreateQueryOptions } from '@/global-state/types/global-create-query-options';
import { memberSchema, MemberSchema } from '@/pages/auth/schema/member-schema';
import { SIGNUP_SERVER_URL } from '@/routes/constant';
import { createQueryKey } from '@/tanstack-query-key/queryKey-factory';
import { AUTH_TOKEN_SESSION_STORAGE } from '@/utils/auth-storage-utils';

const getMemberQueryOption = async <T>({
  queryKey,
  schema
}: CreateQueryOptions<T>) => {
  console.log('getMember', queryKey);
  try {
    const res = await fetch(
      `${SIGNUP_SERVER_URL}`,
      {
        method: 'GET',
        headers: { 'Content-Type': 'application/json',
          Authorization: `Bearer ${AUTH_TOKEN_SESSION_STORAGE.getAccessToken()}`
        }
      }
    );

    if (!res.ok) throw new Error('회원 정보 조회 실패');
    const result = await res.json();
    return schema.parse(result);
  } catch (error) {
    console.error('회원 정보 조회 실패', error);
    throw error;
  }
};
export const memberQueryOption = () =>
  createQueryOptions<MemberSchema>({
    schema: memberSchema,
    queryKey: createQueryKey.auth.getMember(),
    fn: getMemberQueryOption
  });
