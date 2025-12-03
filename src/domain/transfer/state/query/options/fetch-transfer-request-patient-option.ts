import { authFetch } from '@/api/authService';
import {
  transferRequestSchema,
  TransferRequestSchema
} from '@/domain/transfer/schema/transfer-patient-fetch-schema';
import { createQueryOptions } from '@/global-state/query/create-query-option/create-query-option';
import { CreateQueryOptions } from '@/global-state/types/global-create-query-options';
import { TRANSFER_API_URL } from '@/routes/constant';
import { createQueryKey } from '@/tanstack-query-key/queryKey-factory';

const getTransferRequestPatient = async <T>({
  queryKey,
  schema
}: CreateQueryOptions<T>) => {
  const [_key, endPoint, transferPatientId] = queryKey;
  try {
    const result = await authFetch(
      `${TRANSFER_API_URL}/${endPoint}/${transferPatientId}`,
      {
        method: 'GET'
      }
    );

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

export const transferRequestPatientQueryOption = (transferPatientId: string) =>
  createQueryOptions<TransferRequestSchema>({
    schema: transferRequestSchema,
    queryKey: createQueryKey.transfer.transferRequestPatient(transferPatientId),
    fn: getTransferRequestPatient
  });
