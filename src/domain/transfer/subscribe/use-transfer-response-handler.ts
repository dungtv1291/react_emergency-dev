import { ResponsePatientVOSchema } from '@/domain/patient/schema/patientVO-schema';
import { patientQueryOption } from '@/domain/patient/state/query/options/fetch-patient-query-option';
import { setShareUpdatedPatient } from '@/domain/patient/state/store/use-share-updated-patient';
import { GlobalSupabaseTransferRealtime } from '@/domain/patient/types/supabase-subscribe-transfer-patient-list-types';
import { transferNotificationStoreMethods } from '@/feature/transfer-notification/state/store/use-transfer-notification-store';
import { useGlobalAuthStore } from '@/global-state/store/use-global-auth-store';
import { openGlobalDialog } from '@/global-state/store/use-global-dialog-store';
import { TransferIncomingFormContainer } from '@/pages/transfer/form/emergency-power/incoming-form/transfer-incoming-form-container';
import { createQueryKey } from '@/tanstack-query-key/queryKey-factory';
import { QueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import {
  TransferIncomingListSchema,
  TransferIncomingSchema
} from '../schema/transfer-patient-fetch-schema';
import { transferResponsePatientQueryOption } from '../state/query/options/fetch-transfer-response-patient-option';

interface UseTransferResponseHandlerProps {
  queryClient: QueryClient;
}

// 상수 분리
const CONSTANTS = {
  TOAST_DURATION: 40000,
  FIELD_ID: 'TRANSFER_REQUEST' as const
} as const;

// 쿼리 키 상수화
const QUERY_KEYS = (transferType?: 'EMERGENCY' | 'GENERAL' | '') =>
  ({
    INCOMING: createQueryKey.transfer.incoming(transferType),
    PATIENT: createQueryKey.patient.patient()
  }) as const;

/**
 * consumer.transfer_request_id 값을 가지고 useFetchTransferResponsePatientQuery로 fetch 하고 queryKey가 createQueryKey.transfer.incoming()에 filter처리를 transfer_request_id 와 기존데이터의 response.id로 필터처리 해서 데이터 갱신 업데이트 해야함
 */
export const useTransferResponseHandler = ({
  queryClient
}: UseTransferResponseHandlerProps) => {
  /**
   * 기존 캐시된 전송 데이터를 가져오는 함수
   */
  const getCachedTransferData = (
    transferRequestId: string,
    transferType: 'EMERGENCY' | 'GENERAL' | ''
  ): TransferIncomingSchema | null => {
    const cachedData = queryClient.getQueryData<TransferIncomingListSchema>(
      QUERY_KEYS(transferType).INCOMING
    );
    if (!cachedData) return null;

    return (
      cachedData.find((item) => item.response.id === transferRequestId) || null
    );
  };

  /**
   * 두 전송 데이터가 동일한지 비교하는 함수 (is_read 제외)
   */
  const isTransferDataEqual = (
    data1: TransferIncomingSchema | null,
    data2: TransferIncomingSchema | null
  ): boolean => {
    if (!data1 || !data2) return false;

    // 깊은 비교를 위해 JSON.stringify 사용 (단순한 구현)
    // 더 정교한 비교가 필요하다면 lodash.isEqual 등을 사용할 수 있음
    return JSON.stringify(data1) === JSON.stringify(data2);
  };

  /**
   * is_read 변경만 처리하는 함수
   */
  const handleReadStatusNotificationChange = (
    transferRequestId: string
  ): void => {
    transferNotificationStoreMethods.removeNotification(transferRequestId);
  };

  /**
   * 전송 응답 데이터를 가져오는 함수
   */
  const fetchUpdatedTransferData = async (
    transferRequestId: string
  ): Promise<TransferIncomingSchema | null> => {
    try {
      const updatedTransferData = await queryClient.fetchQuery({
        ...transferResponsePatientQueryOption(transferRequestId)
      });
      return updatedTransferData || null;
    } catch (error) {
      console.error('Failed to fetch transfer response data:', error);
      return null;
    }
  };

  /**
   * 전송 데이터 쿼리 캐시를 업데이트하는 함수
   */
  const updateTransferQueryCache = (
    updatedTransferData: TransferIncomingSchema,
    eventType: 'INSERT' | 'UPDATE',
    transferRequestId: string,
    transferType: 'EMERGENCY' | 'GENERAL' | ''
  ): void => {
    queryClient.setQueryData<TransferIncomingListSchema>(
      QUERY_KEYS(transferType).INCOMING,
      (oldData) => {
        if (!oldData) {
          return [updatedTransferData];
        }

        if (eventType === 'INSERT') {
          // INSERT의 경우 새로운 데이터를 배열 맨 앞에 추가
          return [updatedTransferData, ...oldData];
        }

        // UPDATE의 경우 기존 데이터를 찾아서 교체
        const existingIndex = oldData.findIndex(
          (item) => item.response.id === transferRequestId
        );

        if (existingIndex > -1) {
          const newData = [...oldData];
          newData[existingIndex] = updatedTransferData;
          return newData;
        }
        return [...oldData, updatedTransferData];
      }
    );
  };

  /**
   * 전송 알림을 처리하는 함수 (INSERT 이벤트 전용)
   */
  const handleTransferNotification = (
    updatedTransferData: TransferIncomingSchema
  ): void => {
    const userInfo = useGlobalAuthStore.getState().userInfo;

    // 전원알림 전원 상태관리
    transferNotificationStoreMethods.addNotification({
      id: updatedTransferData.response.id,
      requestHospitalName:
        updatedTransferData.patient.requestHospitalName ?? '',
      referrerDt: updatedTransferData.patient.referrerDt,
      full: updatedTransferData,
      isRead: false
    });

    // _T로 끝나는 authorCode를 가진 사용자만 toast 알림 표시 : 전원환자 담당자임
    if (userInfo?.authorCode?.endsWith('_T')) {
      // 전원 노티 하단에 띄우기
      toast.info(`${updatedTransferData.patient.requestHospitalName}에서 `, {
        closeButton: true,
        description: '전원요청이 왔습니다.',
        icon: '🚨',
        duration: CONSTANTS.TOAST_DURATION,
        className:
          'group-[.toaster]:border-2 group-[.toaster]:!border-[#FF889B] group-[.toaster]:[&>button[data-action]]:h-fit group-[.toaster]:[&>button[data-action]]:py-[6px] group-[.toaster]:[&>button[data-action]]:px-3 group-[.toaster]:[&>button[data-action]]:text-[#D5D5D5] group-[.toaster]:[&>button[data-action]]:text-base group-[.toaster]:[&>button[data-action]]:bg-[#505053] group-[.toaster]:[&>button[data-action]]:rounded-[6px] group-[.toaster]:[&>div]:text-[16px] group-[.toaster]:[&>[data-icon]]:text-2xl group-[.toaster]:[&>[data-icon]]:mr-4 group-[.toaster]:[&_[data-description]]:text-[#FF889B]',
        action: {
          label: '확인하기',
          onClick: () =>
            openGlobalDialog(TransferIncomingFormContainer, {
              defaultValues: updatedTransferData
            })
        }
      });
    }
  };

  /**
   * 연결된 환자 데이터를 처리하는 함수
   */
  const handleLinkedPatientData = async (
    linkedPatientId: string
  ): Promise<void> => {
    try {
      const linkedPatient = await queryClient.fetchQuery({
        ...patientQueryOption(linkedPatientId)
      });

      // 공유 상태 업데이트
      setShareUpdatedPatient({
        patientId: linkedPatientId,
        fieldId: CONSTANTS.FIELD_ID,
        updatedPatient: linkedPatient
      });

      // 환자 쿼리 캐시 업데이트
      queryClient.setQueryData(
        QUERY_KEYS().PATIENT,
        (oldData: Map<string, ResponsePatientVOSchema> | undefined) => {
          const map = oldData ? new Map(oldData) : new Map();
          return map.set(linkedPatientId, linkedPatient);

          // const findPatient = map.get(linkedPatientId);

          // if (!findPatient) {
          // }

          // // UPDATE의 경우 기존 환자 데이터를 찾아서 교체
          // return arr.map((item) =>
          //   item?.id === linkedPatient?.id ? linkedPatient : item
          // );
        }
      );
    } catch (error) {
      console.error('Failed to handle linked patient data:', error);
    }
  };

  /**
   * 메인 핸들러 함수 - 전송 응답 업데이트를 처리
   */
  const handleResponseUpdate = async (
    consumer: GlobalSupabaseTransferRealtime,
    eventType: 'INSERT' | 'UPDATE'
  ): Promise<void> => {
    try {
      // 1. 필수 데이터 검증
      if (!consumer.transfer_request_id) {
        return;
      }

      // 2. UPDATE 이벤트이고 is_read가 true인 경우, 데이터 변경 여부 확인
      if (eventType === 'UPDATE' && consumer.is_read) {
        const cachedData = getCachedTransferData(
          consumer.transfer_request_id,
          consumer?.transfer_type
            ? (consumer.transfer_type as 'EMERGENCY' | 'GENERAL')
            : ''
        );
        const updatedData = await fetchUpdatedTransferData(
          consumer.transfer_request_id
        );

        // 기존 데이터와 새 데이터가 동일하면 is_read 변경만 처리하고 종료
        if (
          cachedData &&
          updatedData &&
          isTransferDataEqual(cachedData, updatedData)
        ) {
          handleReadStatusNotificationChange(consumer.transfer_request_id);
          return;
        }
      }

      // 3. 업데이트된 전송 데이터 가져오기
      const updatedTransferData = await fetchUpdatedTransferData(
        consumer.transfer_request_id
      );

      if (!updatedTransferData) {
        return;
      }

      // 4. 전송 데이터 쿼리 캐시 업데이트
      updateTransferQueryCache(
        updatedTransferData,
        eventType,
        consumer.transfer_request_id,
        consumer?.transfer_type
          ? (consumer.transfer_type as 'EMERGENCY' | 'GENERAL')
          : ''
      );

      // 5. INSERT 이벤트 시 알림 처리
      if (eventType === 'INSERT') {
        handleTransferNotification(updatedTransferData);
      }

      // 6. 연결된 환자 데이터 처리
      if (updatedTransferData.response.linkedPatientId) {
        await handleLinkedPatientData(
          updatedTransferData.response.linkedPatientId
        );
      }
    } catch (error) {
      console.error('Failed to process transfer response update:', error);
    }
  };

  return {
    handleResponseUpdate
  };
};
