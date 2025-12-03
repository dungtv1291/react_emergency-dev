import { authFetch } from '@/api/authService';
import { responseV2EmergencyHospitalNedisSchema } from '@/domain/area-status/schema/v2-emergency-hospital-nedis';
import { createQueryOptions } from '@/global-state/query/create-query-option/create-query-option';
import { CreateQueryOptions } from '@/global-state/types/global-create-query-options';
import { EMERGENCY_API_URL } from '@/routes/constant';
import { createQueryKey } from '@/tanstack-query-key/queryKey-factory';

const getEmergencyHospitalNedisData = async <T>({ queryKey, schema }: CreateQueryOptions<T>) => {
  const [_key, endPoint, endPoint2] = queryKey;
  try {
    const res = await authFetch(`${EMERGENCY_API_URL}/${endPoint}/${endPoint2}`, {
      method: 'GET'
    });
    const validatedData = schema.parse(res);
    return validatedData;
  } catch (err) {
    throw err;
  }
};

export const fetchEmergencyHospitalNedisQueryOption = () => {
  return createQueryOptions({
    queryKey: createQueryKey.emergency.hospitalNedis(),
    fn: getEmergencyHospitalNedisData,
    schema: responseV2EmergencyHospitalNedisSchema
  });
}; 