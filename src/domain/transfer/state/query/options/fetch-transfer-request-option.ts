import { authFetch } from '@/api/authService';
import {
  transferListSchema,
  TransferListSchema
} from '@/domain/transfer/schema/transfer-patient-fetch-schema';
import { createQueryOptions } from '@/global-state/query/create-query-option/create-query-option';
import { CreateQueryOptions } from '@/global-state/types/global-create-query-options';
import { TRANSFER_API_URL } from '@/routes/constant';
import { createQueryKey } from '@/tanstack-query-key/queryKey-factory';

const getTransferRequest = async <T>({
  queryKey,
  schema
}: CreateQueryOptions<T>) => {
  const [_key, endPoint, transferType] = queryKey;
  try {
    const result = await authFetch(`${TRANSFER_API_URL}/${endPoint}${transferType ? `?transferType=${transferType}` : ''}`, {
      method: 'GET'
    });

    try {
      const validatedData = schema.parse(result);
      return validatedData;
    } catch (err) {
      throw err;
    }
  } catch (err) {
    throw err;
  }
};

export const transferRequestQueryOption = (transferType?: 'EMERGENCY' | 'GENERAL' | '') =>
  createQueryOptions<TransferListSchema>({
    schema: transferListSchema,
    queryKey: createQueryKey.transfer.request(transferType ?? ''),
    fn: getTransferRequest
  });
