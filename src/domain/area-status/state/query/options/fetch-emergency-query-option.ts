import { authFetch } from '@/api/authService';
import { responseV2EmergencySchema } from '@/domain/area-status/schema/v2-emergency';
import { createQueryOptions } from '@/global-state/query/create-query-option/create-query-option';
import { CreateQueryOptions } from '@/global-state/types/global-create-query-options';
import { EMERGENCY_API_URL } from '@/routes/constant';
import { createQueryKey } from '@/tanstack-query-key/queryKey-factory';

interface GetEmergencyDataProps {
  searchTime: string;
}

const getEmergencyData = async <T>({
  queryKey,
  schema
}: CreateQueryOptions<T>) => {
  const [_key, searchTime] = queryKey;
  const params = new URLSearchParams({
    searchTime: searchTime as string
  });
  
  try {
    const res = await authFetch(`${EMERGENCY_API_URL}/?${params.toString()}`, {
      method: 'GET'
    });

    const validatedData = schema.parse(res);
    return validatedData;
  } catch (err) {
    throw err;
  }
};

export const fetchEmergencyQueryOption = ({ searchTime }: GetEmergencyDataProps) => {
  return createQueryOptions({
    queryKey: createQueryKey.emergency.all(searchTime),
    fn: getEmergencyData,
    schema: responseV2EmergencySchema
  });
}; 