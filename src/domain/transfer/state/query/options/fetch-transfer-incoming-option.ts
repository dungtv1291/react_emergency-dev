import { authFetch } from '@/api/authService';
import {
  TransferIncomingListSchema,
  transferIncomingListSchema
} from '@/domain/transfer/schema/transfer-patient-fetch-schema';
import { createQueryOptions } from '@/global-state/query/create-query-option/create-query-option';
import { CreateQueryOptions } from '@/global-state/types/global-create-query-options';
import { TRANSFER_API_URL } from '@/routes/constant';
import { createQueryKey } from '@/tanstack-query-key/queryKey-factory';

const getTransferIncoming = async <T>({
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
  } catch (error) {
    throw error;
  }
};
export const transferIncomingQueryOption = (transferType?: 'EMERGENCY' | 'GENERAL' | '') =>
  createQueryOptions<TransferIncomingListSchema>({
    schema: transferIncomingListSchema,
    queryKey: createQueryKey.transfer.incoming(transferType ?? ''),
    fn: getTransferIncoming
  });
