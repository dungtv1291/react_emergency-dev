import { authFetch } from '@/api/authService';
import {
  ResponseTransferRequestAvailablePatientSchema,
  responseTransferRequestAvailablePatientSchema
} from '@/domain/transfer/schema/transfer-request-available-patient-fetch-patient';
import { createQueryOptions } from '@/global-state/query/create-query-option/create-query-option';
import { CreateQueryOptions } from '@/global-state/types/global-create-query-options';
import { TRANSFER_API_URL } from '@/routes/constant';
import { createQueryKey } from '@/tanstack-query-key/queryKey-factory';

const getTransferRequestAvailablePatient = async <T>({
  queryKey,
  schema
}: CreateQueryOptions<T>) => {
  const [_key, endPoint] = queryKey;
  try {
    const result = await authFetch(`${TRANSFER_API_URL}/${endPoint}`, {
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

export const transferRequestAvailablePatientQueryOption =
  createQueryOptions<ResponseTransferRequestAvailablePatientSchema>({
    schema: responseTransferRequestAvailablePatientSchema,
    queryKey: createQueryKey.transfer.requestAvailablePatient(),
    fn: getTransferRequestAvailablePatient
  });
