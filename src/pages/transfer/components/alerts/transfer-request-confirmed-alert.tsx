import { AlertDialogAction } from '@/components/ui/alert-dialog';
import { Button } from '@/components/ui/button';
import { TransferIncomingSchema } from '@/domain/transfer/schema/transfer-patient-fetch-schema';
import { closeGlobalAlertDialog } from '@/global-state/store/use-glabal-alert-dialog';
import { openGlobalDialog } from '@/global-state/store/use-global-dialog-store';
import { GlobalDialogProps } from '@/global-state/types/global-dialog';
import { BellRing } from 'lucide-react';
import { TransferIncomingFormContainer } from '../../form/emergency-power/incoming-form/transfer-incoming-form-container';

interface TransferRequestConfirmedAlertProps extends GlobalDialogProps {
  hospitalName: string;
  transferRequestPatientValues: TransferIncomingSchema;
}

export const TransferRequestConfirmedAlert = ({
  hospitalName,
  transferRequestPatientValues
}: TransferRequestConfirmedAlertProps) => {
  return (
    <div className='flex flex-col items-center justify-center gap-3'>
      <BellRing size={55} className='text-yellow-400' />
      <div className='flex flex-col items-center'>
        <h4 className='font-bold text-yellow-400'>전원의뢰 요청이 왔습니다</h4>
        <p>
          <span className='font-bold text-xl'>{hospitalName}</span> 에서
          왔습니다.
        </p>
        <p>확인하시겠습니까?</p>
      </div>
      <div className='flex items-center gap-5'>
        <Button
          className='h-10 w-24 bg-[#8C1E22] dark:text-white hover:bg-[#95262a]'
          onClick={() =>
            openGlobalDialog(TransferIncomingFormContainer, {
              defaultValues: transferRequestPatientValues
            })
          }>
          확인
        </Button>
        <AlertDialogAction asChild>
          <Button
            className='h-10 w-24 bg-[#666666] hover:bg-[#969696] text-white'
            variant='outline'
            onClick={() => closeGlobalAlertDialog()}>
            취소
          </Button>
        </AlertDialogAction>
      </div>
    </div>
  );
};
