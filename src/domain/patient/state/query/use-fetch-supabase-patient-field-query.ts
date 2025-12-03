import { STATUS } from '@/domain/patient/schema/supabase-patient-field-schema';
import { ResponseRealtimePatientFieldStatusSchema } from '@/global-schema/supabase/realtime-patient-field-status-schema';
import { useRefreshHandler } from '@/hooks/use-refresh-handler';
import { handleUseQueryError } from '@/utils/error-utils';
import { useQuery, UseQueryOptions } from '@tanstack/react-query';
import React from 'react';
import { setPatientInputFieldStoreFields } from '../store/use-patient-input-field-store';
import { patientInputFieldStatusOption } from './options/fetch-patient-field-supabase-options';
interface UseFetchSupabasePatientStatusQueryProps {
  useQueryProps?: UseQueryOptions<ResponseRealtimePatientFieldStatusSchema>;
  uniqueId?: string | null;
}
export const useFetchSupabasePatientStatusQuery = ({
  useQueryProps,
  uniqueId
}: UseFetchSupabasePatientStatusQueryProps) => {
  const query = useQuery<ResponseRealtimePatientFieldStatusSchema>({
    ...patientInputFieldStatusOption,
    staleTime: 0,
    gcTime: 0,
    throwOnError: (error, _) => {
      handleUseQueryError(error);
      return false;
    },
    refetchOnMount: false,
    refetchOnReconnect: false,
    refetchOnWindowFocus: false,
    refetchInterval: false,
    ...useQueryProps
  });

  // 환자 필드 EDIT 상태 저장
  React.useEffect(() => {
    if (query.data) {
      if (query.data.length > 0) {
        query.data.forEach((field) =>
          setPatientInputFieldStoreFields({
            patientId: field.patient_id,
            input_field_id: field.input_field_id,
            status: field.status as STATUS,
            updater_id: field.updater_id,
            updater_name: field.updater_name
          })
        );
      }
    }
  }, [query.data]);
  // 새로고침 또는 탭 'off'로 인한 환자 상태 Edit을 Done 변경 훅
  useRefreshHandler({
    uniqueId,
    query: query.data
  });
  return query;
};
