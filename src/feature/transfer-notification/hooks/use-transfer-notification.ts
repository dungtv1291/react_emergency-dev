import { transferIncomingQueryOption } from '@/domain/transfer/state/query/options/fetch-transfer-incoming-option';
import { useFetchTransferIncomingQuery } from '@/domain/transfer/state/query/use-fetch-transfer-incoming-query';
import { useGlobalAuthStore } from '@/global-state/store/use-global-auth-store';
import { isAdminOrDocRole } from '@/utils/fetch-guard';
import React from 'react';
import { useFetchSupabaseTransferNotificationQuery } from '../state/query/use-fetch-supabase-transfer-notification-query';
import { transferNotificationStoreMethods } from '../state/store/use-transfer-notification-store';

export const useTransferNotification = () => {
  const userInfo = useGlobalAuthStore((state) => state?.userInfo);
  const hospitalId = userInfo?.hospitalId ?? null;
  const initailRef = React.useRef(false);
  const { data, isLoading, isError } = useFetchTransferIncomingQuery('', {
    ...transferIncomingQueryOption(''),
    enabled: isAdminOrDocRole(userInfo?.authorCode)
  });
  const { data: transferNotificationData } =
    useFetchSupabaseTransferNotificationQuery({
      hospitalId:
        hospitalId && isAdminOrDocRole(userInfo?.authorCode) ? hospitalId : null
    });

  React.useEffect(() => {
    if (data && transferNotificationData?.length && !initailRef.current) {
      initailRef.current = true;
      data.forEach((transfer) => {
        const response = transfer.response;
        if (!response) return;

        // Find the corresponding notification from Supabase data
        const supabaseNotification = transferNotificationData?.find(
          (n) => n.transfer_request_id === response.id
        );

        // 읽지 않은 알림만 추가
        const isRead = supabaseNotification
          ? supabaseNotification.is_read
          : false;

        if (!isRead) {
          transferNotificationStoreMethods.addNotification({
            id: response.id, // transfer_request_id(supabase transfer) === response.id
            requestHospitalName: transfer.patient.requestHospitalName ?? '',
            referrerDt: transfer.patient.referrerDt,
            full: transfer,
            isRead: false // 읽지 않은 알림만 추가하므로 항상 false
          });
        }
      });
    }
  }, [data, transferNotificationData]);

  return {
    isLoading,
    isError
  };
};
