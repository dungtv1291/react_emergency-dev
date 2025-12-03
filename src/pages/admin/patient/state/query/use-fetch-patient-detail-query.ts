import { QueryFunctionContext, useQuery } from '@tanstack/react-query';
import {
  responseTransferPatientLog,
  ResponseTransferPatientLog
} from '../../schema/transfer-patient-log';
import { TRANSFER_PATIENT_DETAIL_QUERY_KEY } from '@/tanstack-query-key/admin-transfer-patient-key';
import { ADMIN_PATIENT_API_URL } from '@/routes/constant';
import { authFetch } from '@/api/authService';

interface FetchPatientDetailQueryProps {
  id: string;
}
const getPatientDetail = async ({ queryKey }: QueryFunctionContext) => {
  const [_key, id] = queryKey;
  try {
    const response = await authFetch(`${ADMIN_PATIENT_API_URL}/${id}`, {
      headers: {
        'Content-Type': 'application/json'
      }
    });

    const validatedData = responseTransferPatientLog.parse(response);
    return validatedData;
  } catch (error) {
    throw error;
  }
};
export const useFetchPatientDetailQuery = ({
  id
}: FetchPatientDetailQueryProps) => {
  return useQuery<ResponseTransferPatientLog>({
    queryKey: [TRANSFER_PATIENT_DETAIL_QUERY_KEY, id],
    queryFn: getPatientDetail,
    enabled: !!id,
    gcTime: 0,
    staleTime: 0,
    refetchOnWindowFocus: false,
    refetchOnMount: false,
    refetchOnReconnect: false,
    refetchInterval: 0
  });
};
