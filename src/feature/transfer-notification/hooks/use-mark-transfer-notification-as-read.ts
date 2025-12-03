import { useGlobalAuthStore } from '@/global-state/store/use-global-auth-store';
import React from 'react';
import { useMutatePostSupabaseTransferNotificationAsRead } from '../state/mutate/use-mutate-post-supabase-transfer-notification';
import { transferNotificationStoreMethods } from '../state/store/use-transfer-notification-store';

interface UseMarkTransferNotificationAsReadProps {
  transferPatientId?: string;
  transferRequestId?: string; // transfer_request_id(supabase transfer) === response.id
  requestHospitalId: string | null;
  linkedPatientId: string | null;
}

export const useMarkTransferNotificationAsRead = ({
  transferPatientId,
  transferRequestId,
  requestHospitalId,
  linkedPatientId
}: UseMarkTransferNotificationAsReadProps) => {
  const hospitalId = useGlobalAuthStore((state) => state.userInfo?.hospitalId);
  const { mutate: markAsReadOnSupabase } =
    useMutatePostSupabaseTransferNotificationAsRead();
  const transferNotification =
    transferNotificationStoreMethods.getNotificationByTransferPatientId(
      transferPatientId
    );

  React.useEffect(() => {
    if (
      !transferPatientId ||
      !transferRequestId ||
      !hospitalId ||
      !requestHospitalId ||
      !linkedPatientId ||
      !transferNotification
    )
      return;

    // Update local store
    if (!transferNotification.isRead) {
      markAsReadOnSupabase(
        {
          hospitalId,
          transferPatientId,
          transferRequestId,
          requestHospitalId,
          linkedPatientId: linkedPatientId
        },
        {}
      );
    }
  }, [transferPatientId, transferRequestId, hospitalId, requestHospitalId]);
};
