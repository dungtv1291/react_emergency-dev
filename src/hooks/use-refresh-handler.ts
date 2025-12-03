import { STATUS } from '@/domain/patient/schema/supabase-patient-field-schema';
import { updateStatusToDoneOnReload } from '@/domain/patient/service/patient-supabase-service';
import { ResponseRealtimePatientFieldStatusSchema } from '@/global-schema/supabase/realtime-patient-field-status-schema';
import React from 'react';

interface UseRefreshHandlerProps {
  uniqueId?: string | null;
  query?: ResponseRealtimePatientFieldStatusSchema;
}

/**
 * 새로 고침 시 또는 갑작스러운 탭 off를 통해 Edit인 경우 환자 상태를 DONE으로 변경
 * @param uniqueId 사용자 고유 ID
 */
export const useRefreshHandler = ({
  uniqueId,
  query
}: UseRefreshHandlerProps) => {
  // 새로 고침 시 또는 탭 off였다가 다시 들어왔을 경우 환자 상태를 DONE으로 변경
  React.useEffect(() => {
    if (query && uniqueId) {
      if (query.length > 0) {
        const editStatusFields = query.filter(
          (data) => data.status === STATUS.EDIT && data.updater_id === uniqueId
        );
        updateStatusToDoneOnReload(editStatusFields);
      }
    }
  }, [query, uniqueId]);
};
