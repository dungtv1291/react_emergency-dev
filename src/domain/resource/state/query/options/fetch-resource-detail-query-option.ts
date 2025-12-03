import { authFetch } from '@/api/authService';
import { responseResourceDetailSchema } from '@/global-schema/resource/disease-detail-schema';
import { createQueryOptions } from '@/global-state/query/create-query-option/create-query-option';
import { CreateQueryOptions } from '@/global-state/types/global-create-query-options';
import { RESOURECE_API_URL } from '@/routes/constant';
import { createQueryKey } from '@/tanstack-query-key/queryKey-factory';

const getResourceDeitailDisease = async <T>({
  queryKey,
  schema
}: CreateQueryOptions<T>) => {
  const [_key, endPoint, templateId] = queryKey;
  try {
    const result = await authFetch(
      `${RESOURECE_API_URL}/${endPoint}/${templateId}`,
      {
        method: 'GET'
      }
    );
    const validatedData = schema.parse(result);
    return validatedData;
  } catch (err) {
    console.error(`resourceDisease : ${endPoint} api ${err}`);
    throw err;
  }
};

export const resourceDetailDiseaseQueryOption = (templateId: string) =>
  createQueryOptions({
    queryKey: createQueryKey.resource.diseaseById(templateId),
    schema: responseResourceDetailSchema,
    fn: getResourceDeitailDisease
  });
