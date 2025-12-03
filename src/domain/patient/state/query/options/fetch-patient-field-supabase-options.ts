import { fetchSupabase } from '@/api/supabase-service';
import {
  ResponseRealtimePatientFieldStatusSchema,
  responseRealtimePatientFieldStatusSchema
} from '@/global-schema/supabase/realtime-patient-field-status-schema';
import { createQueryOptions } from '@/global-state/query/create-query-option/create-query-option';
import { CreateQueryOptions } from '@/global-state/types/global-create-query-options';
import { createQueryKey } from '@/tanstack-query-key/queryKey-factory';

const getRealTimePatientInputFieldStatus = async <T>({
  schema,
  queryKey
}: CreateQueryOptions<T>) => {
  const [_key, endPoint] = queryKey;
  try {
    const res = await fetchSupabase(`${endPoint}?status=eq.EDIT`, {
      method: 'GET'
    });

    const validatedData = schema.parse(res);

    return validatedData;
  } catch (err) {
    throw err;
  }
};

export const patientInputFieldStatusOption: ReturnType<
  typeof createQueryOptions<ResponseRealtimePatientFieldStatusSchema>
> = createQueryOptions<ResponseRealtimePatientFieldStatusSchema>({
  schema: responseRealtimePatientFieldStatusSchema,
  queryKey: createQueryKey.supabase.patient(),
  fn: getRealTimePatientInputFieldStatus
});
