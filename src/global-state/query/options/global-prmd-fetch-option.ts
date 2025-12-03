import { authFetch } from '@/api/authService';
import { paramedicRequestSchema } from '@/global-schema/prmd/prmd-schema';
import { CreateQueryOptions } from '@/global-state/types/global-create-query-options';
import { DEFAULT_SERVER_URL } from '@/routes/constant';
import { createQueryKey } from '@/tanstack-query-key/queryKey-factory';
import { createQueryOptions } from '../create-query-option/create-query-option';

const getPrmdList = async <T>({ queryKey, schema }: CreateQueryOptions<T>) => {
  const [prmdId] = queryKey;
  try {
    const response = await authFetch(`${DEFAULT_SERVER_URL}/${prmdId}`);
    return schema.parse(response);
  } catch (err) {
    console.error(err);
    throw err;
  }
};

export const globalPrmdFetchOption = createQueryOptions({
  queryKey: createQueryKey.prmd.list(),
  fn: getPrmdList,
  schema: paramedicRequestSchema
});
