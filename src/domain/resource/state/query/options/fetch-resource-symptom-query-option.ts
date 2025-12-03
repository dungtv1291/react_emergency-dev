import { authFetch } from '@/api/authService';
import { responseResourceCoreSymptomSchema } from '@/global-schema/resource/symptom-core-schema';
import { createQueryOptions } from '@/global-state/query/create-query-option/create-query-option';
import { CreateQueryOptions } from '@/global-state/types/global-create-query-options';
import { RESOURECE_API_URL } from '@/routes/constant';
import { createQueryKey } from '@/tanstack-query-key/queryKey-factory';

const getResourceSymptom = async <T>({
  queryKey,
  schema
}: CreateQueryOptions<T>) => {
  const [_key, endPoint] = queryKey;
  try {
    const result = await authFetch(`${RESOURECE_API_URL}/${endPoint}`, {
      method: 'GET'
    });
    const validatedData = schema.parse(result);
    return validatedData;
  } catch (err) {
    console.error(`resourceSymptom : ${endPoint} api ${err}`);
    throw err;
  }
};

export const resourceSymptomQueryOption = createQueryOptions({
  queryKey: createQueryKey.resource.symptom(),
  schema: responseResourceCoreSymptomSchema,
  fn: getResourceSymptom
});
