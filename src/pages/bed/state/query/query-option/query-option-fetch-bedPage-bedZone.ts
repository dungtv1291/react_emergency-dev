import { authFetch } from '@/api/authService';
import {
  responseBedPageBedZoneSchema,
  ResponseBedPageBedZoneSchema
} from '@/domain/bed/schema/bedZone-schema';

import { createQueryOptions } from '@/global-state/query/create-query-option/create-query-option';
import { CreateQueryOptions } from '@/global-state/types/global-create-query-options';
import { BED_API_URL } from '@/routes/constant';
import { createQueryKey } from '@/tanstack-query-key/queryKey-factory';

const getBedPageBedZone = async <T>({
  queryKey,
  schema
}: CreateQueryOptions<T>) => {
  const [_key, endPoint] = queryKey;
  try {
    const result = await authFetch(`${BED_API_URL}/${endPoint}`, {
      method: 'GET'
    });
    const validatedData = schema.parse(result);
    return validatedData;
  } catch (err) {
    console.error(`bedPage : bedZone api ${err}`);
    throw err;
  }
};

export const bedPageBedZoneQueryOption =
  createQueryOptions<ResponseBedPageBedZoneSchema>({
    schema: responseBedPageBedZoneSchema,
    queryKey: createQueryKey.bed.bedZone(),
    fn: getBedPageBedZone
  });
