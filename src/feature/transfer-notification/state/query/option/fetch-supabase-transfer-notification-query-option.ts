import {
  SUPABASE_ANON_KEY,
  SUPABASE_URL
} from '@/components/@global/global-supabase-consumer-realtime';
import {
  SupabaseTransferNotificationListSchema,
  supabaseTransferNotificationListSchema
} from '@/feature/transfer-notification/schema/supabase-transfer-notification-schema';
import { createQueryOptions } from '@/global-state/query/create-query-option/create-query-option';
import { CreateQueryOptions } from '@/global-state/types/global-create-query-options';
import { createQueryKey } from '@/tanstack-query-key/queryKey-factory';
import { AUTH_TOKEN_SESSION_STORAGE } from '@/utils/auth-storage-utils';
/**
 * supabase transfer의 전원알림 조회 쿼리 옵션
 * @returns
 */

const getSupabaseTransferNotification = async <T>({
  queryKey,
  schema
}: CreateQueryOptions<T>) => {
  const [_key, endPoint, hospitalId] = queryKey;
  try {
    const accessToken = AUTH_TOKEN_SESSION_STORAGE.getAccessToken();
    const res = await fetch(
      `${SUPABASE_URL}/${endPoint}?response_hospital_id=eq.${hospitalId}`, // 본원 기준으로 조회
      {
        method: 'GET',
        headers: {
          Authorization: `Bearer ${accessToken}`,
          apikey: SUPABASE_ANON_KEY,
          'Content-Type': 'application/json',
          Prefer: 'resolution=merge-duplicates'
        }
      }
    );
    const result = await res.json();
    return schema.parse(result);
  } catch (error) {
    throw error;
  }
};
export const fetchSupabaseTransferNotificationQueryOption = (
  hospitalId: string | null
) =>
  createQueryOptions<SupabaseTransferNotificationListSchema>({
    queryKey: hospitalId
      ? createQueryKey.transferNotification.transferNotificationByHospitalId(
          hospitalId
        )
      : [],
    schema: supabaseTransferNotificationListSchema,
    fn: getSupabaseTransferNotification
  });
