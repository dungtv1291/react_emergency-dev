import { TransferRequestSchema } from '@/domain/transfer/schema/transfer-patient-fetch-schema';
import { useMutatePostSupbaseRequest } from '@/domain/transfer/state/mutate/use-mutate-post-supbase-request';
import { useMutatePutTransferRequestConfirmedHospital } from '@/domain/transfer/state/mutate/use-mutate-put-transfer-request-confirmed-hospital';
import { openGlobalDialog } from '@/global-state/store/use-global-dialog-store';
import { TransferSaveCompleteAlert } from '../../alerts/transfer-save-complete-alert';
import { RequestDataTableBodyExpandedCell } from './data-table-body-row-expanded-cell';
interface RequestDataTableBodyExpandedRowProps {
  expandedRow: TransferRequestSchema['responses'];
  confirmedHospitalId: string | null;
  transferPatientId: string;
}
export const RequestDataTableBodyExpandedRow = ({
  expandedRow,
  confirmedHospitalId,
  transferPatientId
}: RequestDataTableBodyExpandedRowProps) => {
  const { mutate: mutatePutTransferRequestConfirmedHospital } =
    useMutatePutTransferRequestConfirmedHospital();
  const { mutate: mutatePostSupabaseTransferRequest } =
    useMutatePostSupbaseRequest();
  const handlePutTransferRequestConfirmedHospital = (
    confirmedHospitalId: string,
    transferPatientId: string
  ) => {
    if (!confirmedHospitalId) return;

    mutatePutTransferRequestConfirmedHospital(
      {
        confirmHospitalId: confirmedHospitalId,
        transferPatientId: transferPatientId,
        cancelStatus: false // 전원확정일 시 cancelStatus false값
      },
      {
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
            }
          });
        }
      }
    );
  };
  return (
    <div className='dark:bg-[#464646] p-2 mt-2 col-span-full rounded-sm'>
      {expandedRow.map((cell) => (
        <RequestDataTableBodyExpandedCell
          key={cell.id}
          expandedCell={cell}
          handlePutTransferRequestConfirmedHospital={
            handlePutTransferRequestConfirmedHospital
          }
          confirmedHospitalId={confirmedHospitalId}
          transferPatientId={transferPatientId}
        />
      ))}
    </div>
  );
};
