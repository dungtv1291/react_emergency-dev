import { createQueryOptions } from '@/global-state/query/create-query-option/create-query-option';
import { CreateQueryOptions } from '@/global-state/types/global-create-query-options';
import {
  findMemberIdRequestSchema,
  FindMemberIdResponseSchema
} from '@/pages/auth/schema/find-memberId-form-schema';
import { SIGNUP_SERVER_URL } from '@/routes/constant';
import { createQueryKey } from '@/tanstack-query-key/queryKey-factory';

const getMemberIdQueryOption = async <T>({
  queryKey,
  schema
}: CreateQueryOptions<T>) => {
  const [_, __endPoint, phoneNumber] = queryKey;

  try {
    const res = await fetch(`${SIGNUP_SERVER_URL}/id?phoneNum=${phoneNumber}`, {
      method: 'GET',
      headers: { 'Content-Type': 'application/json' }
    });
    if (!res.ok) throw new Error('아이디 찾기 실패');
    const result = await res.json();
    const validatedResult = schema.parse(result);
    return validatedResult;
  } catch (err) {
    throw err;
  }
};

export const memberIdQueryOption = (phoneNumber?: string) =>
  createQueryOptions<FindMemberIdResponseSchema>({
    schema: findMemberIdRequestSchema.findMemberIdResponseSchema,
    queryKey: phoneNumber ? createQueryKey.auth.findMemberId(phoneNumber) : [],
    fn: getMemberIdQueryOption
  });
