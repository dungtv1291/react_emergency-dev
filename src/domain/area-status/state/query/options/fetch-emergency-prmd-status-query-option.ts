import { authFetch } from '@/api/authService';
import { emergencyPrmdStatusSchema } from '@/domain/area-status/schema/v2-emergency-prmd-status';
import { createQueryOptions } from '@/global-state/query/create-query-option/create-query-option';
import { CreateQueryOptions } from '@/global-state/types/global-create-query-options';
import { EMERGENCY_API_URL } from '@/routes/constant';
import { createQueryKey } from '@/tanstack-query-key/queryKey-factory';

const getEmergencyPrmdStatusData = async <T>({
  queryKey,
  schema
}: CreateQueryOptions<T>) => {
  const [_key, endPoint, id] = queryKey;
  const params = new URLSearchParams({
    id: id as string
  });
  try {
    const res = await authFetch(`${EMERGENCY_API_URL}/${endPoint}?${params.toString()}`, {
      method: 'GET'
    });
    
    const validatedData = schema.parse(res);
    return validatedData;
  } catch (err) {
    throw err;
  }
};

export const fetchEmergencyPrmdStatusQueryOption = (id: string) => {
  return createQueryOptions({
    queryKey: createQueryKey.emergency.prmdStatus(id),
    fn: getEmergencyPrmdStatusData,
    schema: emergencyPrmdStatusSchema
  });
}; 