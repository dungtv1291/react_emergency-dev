import { Button } from '@/components/ui/button';
import { SupabaseTransferSchema } from '@/domain/transfer/schema/supabase-transfer-patient-schema';
import { TransferRequestSchema } from '@/domain/transfer/schema/transfer-patient-fetch-schema';
import { TransferRequestAvailablePatientSchema } from '@/domain/transfer/schema/transfer-request-available-patient-fetch-patient';
import { _InputTransferRequestPatientSchema } from '@/domain/transfer/schema/transfer-request-patient-form-schema';
import { useMutatePostSupbaseRequest } from '@/domain/transfer/state/mutate/use-mutate-post-supbase-request';
import { useMuateTransferRequestPatientReferStatus } from '@/domain/transfer/state/mutate/use-mutate-put-transfer-request-patient-status';
import { setTransferRequestPatientFormDisabled } from '@/domain/transfer/state/store/use-transfer-form-store';
import { setTransferPatientFormValues } from '@/domain/transfer/utils/set-transfer-patient-form-values';
import { closeGlobalAlertDialog } from '@/global-state/store/use-glabal-alert-dialog';
import { closeGlobalDialog } from '@/global-state/store/use-global-dialog-store';
import { GlobalAlertDialogProps } from '@/global-state/types/global-alert-dialog';
import { UseFormSetValue } from 'react-hook-form';
interface TransferAlreadyConfirmedAlertProps extends GlobalAlertDialogProps {
  transferRequestPatientValues: TransferRequestAvailablePatientSchema;
  setValue: UseFormSetValue<_InputTransferRequestPatientSchema>;
}

export const TransferAlreadyConfirmedAlert = ({
  id,
  transferRequestPatientValues,
  setValue
}: TransferAlreadyConfirmedAlertProps) => {
  const { mutate } = useMuateTransferRequestPatientReferStatus();
  const { mutate: mutatePostSupabaseRequest } = useMutatePostSupbaseRequest();
  return (
    <div className='flex flex-col items-center gap-3'>
      <img
        src='/patient/images/transfer_request.png'
        alt='전원 요청한 이미지'
        className='w-24'
      />
      {/* <Folder size={48} className='text-yellow-400' /> */}
      <h4 className='text-md font-bold text-[#FFC84D]'>
        전원확정된 환자입니다.
      </h4>
      <div className='flex flex-col gap-1 text-center text-sm'>
        <p>전원을 취소하고 다시 요청하시겠습니까?</p>
        <p>취소 시 이전에 작성했던 내용을 불러올 수 있습니다.</p>
      </div>
      <div className='flex gap-2 mt-3'>
        <Button
          className='h-10'
          variant={'destructive'}
          onClick={() => {
            mutate(
              {
                cancelStatus: true, // 취소값을 true로 하기로 확정난거
                transferPatientId:
                  transferRequestPatientValues.transferPatientId as string
              },
              {
                onSuccess(data: unknown) {
                  // Cast data to the proper type
                  const responseData = data as TransferRequestSchema;

                  const supabaseTransferRequests: SupabaseTransferSchema[] =
                    responseData.responses.map((response) => ({
                      transfer_request_id: response.id,
                      transfer_patient_id:
                        responseData.patient.transferPatientId,
                      request_hospital_id: responseData.patient
                        .requestHospitalId as string,
                      response_hospital_id: response.responseHospitalId,
                      linked_patient_id: response.linkedPatientId as string,
                      updated_at: new Date().toISOString(),
                      is_read: false,
                      // response_status 값은 뺀다.
                      transfer_type: responseData.patient.transferType as string
                    }));
                  mutatePostSupabaseRequest(supabaseTransferRequests, {
                    onSuccess() {
                      // form에 환자연계
                      setTransferPatientFormValues(
                        transferRequestPatientValues,
                        setValue
                      );
                      // 재요청은 form disabled 상태 해제
                      setTransferRequestPatientFormDisabled(false);
                      // 모달 닫기
                      if (id) {
                        closeGlobalDialog(id);
                      }
                    }
                  });
                }
              }
            );
          }}>
          전원 재요청
        </Button>

        <Button
          className='bg-[#666666] h-10 w-24 hover:bg-[#969696]'
          variant={'secondary'}
          onClick={() => {
            setTransferPatientFormValues(
              transferRequestPatientValues,
              setValue
            );
            // 취소 버튼 클릭 시 폼 disabled 처리
            setTransferRequestPatientFormDisabled(true);
            closeGlobalAlertDialog(id);
          }}>
          취소
        </Button>
      </div>
    </div>
  );
};
