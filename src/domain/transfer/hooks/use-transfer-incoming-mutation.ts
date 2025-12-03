import { useMutatePostSupbaseResponse } from '@/domain/transfer/state/mutate/use-mutate-post-supbase-response';
import { useMutatePutTransferIncomingResponseStatus } from '@/domain/transfer/state/mutate/use-mutate-put-transfer-incoming-response-status';
import { closeGlobalAlertDialog } from '@/global-state/store/use-glabal-alert-dialog';
import { closeGlobalDialog } from '@/global-state/store/use-global-dialog-store';
import { SupabaseTransferSchema } from '../schema/supabase-transfer-patient-schema';
import { TransferIncomingPatientFormSchema } from '../schema/transfer-incoming-patient-form-schema';
import { TransferIncomingSchema } from '../schema/transfer-patient-fetch-schema';
import { transferRequestMutateSchemas } from '../schema/transfer-patient-request-mutate-schema';

export const useTransferIncomingMutation = () => {
  const { mutate: mutatePutTransferIncomingResponseStatus } =
    useMutatePutTransferIncomingResponseStatus();
  const { mutate: mutatePostSupbaseResponse } = useMutatePostSupbaseResponse();

  const onSubmitTransferIncomingMutate = (
    data: TransferIncomingPatientFormSchema
  ) => {
    const validatedData = transferRequestMutateSchemas.requestIncoming.parse({
      transferManagerId: data.id,
      acceptanceResponseCodeId: data.responseStatusCodeId
    });
    mutatePutTransferIncomingResponseStatus(validatedData, {
      onSuccess: (data) => {
        const responseData = data as TransferIncomingSchema;
        const supabaseTransferResponse: SupabaseTransferSchema = {
          transfer_request_id: responseData.response.id,
          transfer_patient_id: responseData.patient.transferPatientId,
          request_hospital_id: responseData.patient.requestHospitalId as string,
          response_hospital_id: responseData.response.responseHospitalId,
          linked_patient_id: responseData.response.linkedPatientId as string,
          updated_at: new Date().toISOString(),
          transfer_type: responseData.patient.transferType as string
        };
        mutatePostSupbaseResponse(supabaseTransferResponse, {
          onSuccess: () => {
            closeGlobalDialog();
            closeGlobalAlertDialog();
          },
          onError: (error) => {
            console.error('useMutatePostSupbaseResponse', error);
          }
        });
      }
    });
  };

  return {
    onSubmitTransferIncomingMutate
  };
};
