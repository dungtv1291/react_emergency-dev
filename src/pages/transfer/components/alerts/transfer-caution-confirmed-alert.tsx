/**
 *
 * @description
 * 확정가능 -> 확정됨으로 변경 시
 */

import { Button } from '@/components/ui/button';
import { TransferRequestSchema } from '@/domain/transfer/schema/transfer-patient-fetch-schema';
import { TransferRequestMutateSchemas } from '@/domain/transfer/schema/transfer-patient-request-mutate-schema';
import { useMutatePostSupbaseRequest } from '@/domain/transfer/state/mutate/use-mutate-post-supbase-request';
import { useMutatePutTransferRequestConfirmedHospital } from '@/domain/transfer/state/mutate/use-mutate-put-transfer-request-confirmed-hospital';
import { closeGlobalAlertDialog } from '@/global-state/store/use-glabal-alert-dialog';
import {
  closeGlobalDialog,
  openGlobalDialog
} from '@/global-state/store/use-global-dialog-store';
import { GlobalAlertDialogProps } from '@/global-state/types/global-alert-dialog';
import { TriangleAlert } from 'lucide-react';
import { toast } from 'sonner';
import { TransferSaveCompleteAlert } from './transfer-save-complete-alert';
interface TransferCautionConfirmedAlertProps extends GlobalAlertDialogProps {
  values: TransferRequestMutateSchemas['request'];
}
export const TransferCautionConfirmedAlert = ({
  values,
  id
}: TransferCautionConfirmedAlertProps) => {
  const { mutate: mutatePutTransferRequestConfirmedHospital } =
    useMutatePutTransferRequestConfirmedHospital();
  const { mutate: mutatePostSupabaseTransferRequest } =
    useMutatePostSupbaseRequest();
  return (
    <div className='flex items-center flex-col gap-5'>
      <TriangleAlert size={80} className='mt-3 text-[#ff889b]' />
      {values.cancelStatus ? (
        <div className='text-center text-sm'>
          <p>삭제한 후에는</p>
          <p>데이터를 다시 되살릴 수 없습니다.</p>
          <p>정말 삭제하시겠습니까?</p>
        </div>
      ) : (
        <div className='text-center text-sm'>
          <p>확정하신 후에는 수정할 수 없습니다.</p>
          <p>수정을 원하시면 전원취소를 해야 합니다.</p>
          <p>확정하시겠습니까?</p>
        </div>
      )}
      <div className='flex justify-center gap-4'>
        <Button
          className='h-10 w-24 text-white bg-[#666666] hover:bg-[#969696]'
          onClick={() => {
            closeGlobalAlertDialog(id);
          }}>
          취소
        </Button>
        <Button
          className='h-10 bg-[#8C1E22] dark:text-white w-24 hover:bg-[#95262a]'
          onClick={() => {
            mutatePutTransferRequestConfirmedHospital(values, {
              onSuccess(data) {
                const responseData = data as TransferRequestSchema;

                const supabaseTransferRequest = responseData.responses.map(
                  (response) => ({
                    transfer_request_id: response.id,
                    transfer_patient_id: responseData.patient.transferPatientId,
                    request_hospital_id: responseData.patient
                      .requestHospitalId as string,
                    response_hospital_id: response.responseHospitalId,
                    linked_patient_id: response.linkedPatientId as string,
                    updated_at: new Date().toISOString(),
                    is_read: false,
                    transfer_type: responseData.patient.transferType as string
                  })
                );
                mutatePostSupabaseTransferRequest(supabaseTransferRequest, {
                  onSuccess: () => {
                    openGlobalDialog(TransferSaveCompleteAlert, {
                      dialogContentProps: {
                        className:
                          'border-4 border-[#409eff] p-4 max-w-72 h-52 [&>button]:hidden'
                      },
                      modal: false
                    });

                    closeGlobalDialog();
                    closeGlobalAlertDialog(id);
                  }
                });
              },
              onError() {
                toast.error('전원취소 실패', {
                  description: '문제가 발생했습니다. ',
                  position: 'top-right'
                });
                closeGlobalAlertDialog(id);
              }
            });
          }}>
          확인
        </Button>
      </div>
    </div>
  );
};
