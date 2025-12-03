import { authFetch } from '@/api/authService';
import { TRANSFER_API_URL } from '@/routes/constant';
import { TransferRequestMutateSchemas } from '../schema/transfer-patient-request-mutate-schema';

/**
 * 전원 요청 상태 변경 API
 * @endpoint api/v2/transfer/request/status
 * @param transferPatientId 전원 환자 ID
 * @param cancelStatus 취소 상태 (false: 취소안함, true: 취소)
 */
export const transferMutateChangePatientReferStatus = async ({
  transferPatientId,
  cancelStatus
}: TransferRequestMutateSchemas['requestStatus']) => {
  try {
    const res = await authFetch(`${TRANSFER_API_URL}/request/status`, {
      method: 'PUT',
      body: JSON.stringify({
        transferPatientId,
        cancelStatus
      }),
      headers: {
        'Content-Type': 'application/json'
      }
    });
    console.log('transferMutateChangePatientReferStatus', res);
    return res;
  } catch (err) {
    console.error('transferMutateChangePatientReferStatus', err);
    throw err;
  }
};

export const transferMutateCreateTransferRequest = async (
  props: TransferRequestMutateSchemas['transferPatient']
) => {
  try {
    const res = await authFetch(`${TRANSFER_API_URL}/request`, {
      method: 'POST',
      body: JSON.stringify(props),
      headers: {
        'Content-Type': 'application/json'
      }
    });

    return res;
  } catch (err) {
    console.error('transferMutateCreateTransferRequest', err);
    throw err;
  }
};

/**
 * 전원확정 요청
 * @endpoint api/v2/transfer/request
 * @param transferPatientId 전원 환자 ID
 * @param confirmHospitalId 확정 병원 ID
 * @param cancelStatus 취소 상태 (false: 취소안함, true: 취소)
 * @Description cancelStatus가 취소(true) 이고 confirmHospitalId가 있을 경우 전원 취소가 우선순위가 된다.
 */
export const transferMutateUpdateTransferRequest = async (
  props: TransferRequestMutateSchemas['request']
) => {
  try {
    const res = await authFetch(`${TRANSFER_API_URL}/request`, {
      method: 'PUT',
      body: JSON.stringify(props),
      headers: {
        'Content-Type': 'application/json'
      }
    });

    return res;
  } catch (err) {
    console.error('transferMutateUpdateTransferRequest', err);
    throw err;
  }
};

export const transferMutateIncomingTransferRequest = async (
  props: TransferRequestMutateSchemas['requestIncoming']
) => {
  try {
    const res = await authFetch(`${TRANSFER_API_URL}/request/incoming`, {
      method: 'PUT',
      body: JSON.stringify(props),
      headers: {
        'Content-Type': 'application/json'
      }
    });
    return res;
  } catch (err) {
    console.error('transferMutateIncomingTransferRequest', err);
    throw err;
  }
};
