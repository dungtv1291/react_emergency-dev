import { authFetch } from '@/api/authService';
import { responseV2EmergencyPrmdSchema } from '@/domain/area-status/schema/v2-emergency-prmd';
import { createQueryOptions } from '@/global-state/query/create-query-option/create-query-option';
import { CreateQueryOptions } from '@/global-state/types/global-create-query-options';
import { EMERGENCY_API_URL } from '@/routes/constant';
import { createQueryKey } from '@/tanstack-query-key/queryKey-factory';

const getEmergencyPrmdData = async <T>({
  queryKey,
  schema
}: CreateQueryOptions<T>) => {
  const [_key, endPoint] = queryKey;
  try {
    const res = await authFetch(`${EMERGENCY_API_URL}/${endPoint}`, {
      method: 'GET'
    });
    
    const validatedData = schema.parse(res);
    return validatedData;
  } catch (err) {
    throw err;
  }
};

export const fetchEmergencyPrmdQueryOption = () => {
  return createQueryOptions({
    queryKey: createQueryKey.emergency.prmd(),
    fn: getEmergencyPrmdData,
    schema: responseV2EmergencyPrmdSchema
  });
}; 