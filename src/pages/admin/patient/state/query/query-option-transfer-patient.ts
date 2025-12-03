import {
  keepPreviousData,
  QueryFunctionContext,
  queryOptions
} from '@tanstack/react-query';

import { responseTransferPatientListSchema } from '../../schema/transfer-patient';
import {
  TRANSFER_PATIENT_LIST_KEY,
  TRANSFER_PATIENT_QUERY_KEY
} from '@/tanstack-query-key/admin-transfer-patient-key';
import { ADMIN_PATIENT_API_URL } from '@/routes/constant';
import { authFetch } from '@/api/authService';
import { ZodError } from 'zod';

interface QueryOption {
  firstIndex: number;
  recordSize: number;
  searchKeyword?: string;
  startDate: string;
  endDate: string;
}
type TransferPatientQueryKey = [
  'transfer-patient',
  'list',
  number,
  number,
  string,
  string,
  string
];

const getTransferPatient = async ({
  queryKey
}: QueryFunctionContext<TransferPatientQueryKey>) => {
  const [_key, _list, firstIndex, recordSize, startDate, endDate, q] = queryKey;
  const param = new URLSearchParams({
    firstIndex: firstIndex.toString(),
    recordSize: recordSize.toString(),
    startDate,
    endDate
  });
  if (q !== 'init') {
    param.append('searchKeyword', q);
  }

  const url = `${ADMIN_PATIENT_API_URL}?${param.toString()}`;
  try {
    const res = await authFetch(url, {
      method: 'GET'
    });

    try {
      const validatedData = responseTransferPatientListSchema.parse(res);
      return validatedData;

      // xử lý validatedData
    } catch (error) {
      if (error instanceof ZodError) {
        // Xem chi tiết lỗi
        console.error(error.errors);
        // hoặc log toàn bộ error
        console.dir(error, { depth: null });
      } else {
        // Lỗi khác (không phải của Zod)
        console.error(error);
      }
    }
  } catch (err) {
    throw err;
  }
};
export const transferPatientQueryOption = ({
  firstIndex,
  recordSize,
  searchKeyword,
  startDate,
  endDate
}: QueryOption) => {
  return queryOptions({
    queryKey: [
      TRANSFER_PATIENT_QUERY_KEY,
      TRANSFER_PATIENT_LIST_KEY,
      firstIndex,
      recordSize,
      startDate,
      endDate,
      searchKeyword ?? 'init'
    ],
    queryFn: getTransferPatient,
    placeholderData: keepPreviousData,
    staleTime: 0,
    gcTime: 0,
    refetchInterval: false,
    refetchOnWindowFocus: false,
    retry: false,
    retryOnMount: false
  });
};
