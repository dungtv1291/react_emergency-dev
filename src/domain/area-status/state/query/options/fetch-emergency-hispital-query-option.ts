import { authFetch } from '@/api/authService';
import { responseV2EmergencyHospitalSchema } from '@/domain/area-status/schema/v2-emergency-hospital';
import { createQueryOptions } from '@/global-state/query/create-query-option/create-query-option';
import { CreateQueryOptions } from '@/global-state/types/global-create-query-options';
import { EMERGENCY_API_URL } from '@/routes/constant';
import { createQueryKey } from '@/tanstack-query-key/queryKey-factory';

const getEmergencyHospitalData = async <T>({ queryKey, schema }: CreateQueryOptions<T>) => {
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

export const fetchEmergencyHospitalQueryOption = () => {
  return createQueryOptions({
    queryKey: createQueryKey.emergency.hospital(),
    fn: getEmergencyHospitalData,
    schema: responseV2EmergencyHospitalSchema
  });
}; 