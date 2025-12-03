import { Skeleton } from '@/components/ui/skeleton';
import {
  transferIncomingSchema,
  TransferIncomingSchema
} from '@/domain/transfer/schema/transfer-patient-fetch-schema';
import { transferResponsePatientQueryOption } from '@/domain/transfer/state/query/options/fetch-transfer-response-patient-option';
import { responseGlobalCommListSchema } from '@/global-schema/global-comm-list/globalcomm-list-schema';
import { globalResponseTransferStatusQueryOption } from '@/global-state/query/options/use-global-option';
import { GlobalDialogProps } from '@/global-state/types/global-dialog';
import { useQuery } from '@tanstack/react-query';
import { TransferIncomingForm } from './transfer-incoming-form';
interface TransferIncomingFormProps extends GlobalDialogProps {
  defaultValues: TransferIncomingSchema;
}
export const TransferIncomingFormContainer = ({
  defaultValues,
  id: dialogId
}: TransferIncomingFormProps) => {
  // // 필요 옵션 가져오기
  const { data, isLoading: isLoadingResponseTransferStatus } = useQuery({
    ...globalResponseTransferStatusQueryOption
  });
  const {
    data: transferResponsePatient,
    isLoading: isLoadingTransferResponsePatient
  } = useQuery({
    ...transferResponsePatientQueryOption(defaultValues.response.id),
    staleTime: 0,
    gcTime: 0
  });

  if (isLoadingResponseTransferStatus || isLoadingTransferResponsePatient) {
    return <Skeleton className='w-full h-full' />;
  }

  const responseStatusOptions = responseGlobalCommListSchema.parse(data);
  const validatedTransferResponsePatient = transferIncomingSchema.parse(
    transferResponsePatient
  );
  return (
    <TransferIncomingForm
      defaultValues={validatedTransferResponsePatient}
      responseStatusOptions={responseStatusOptions}
      id={dialogId}
    />
  );
};
