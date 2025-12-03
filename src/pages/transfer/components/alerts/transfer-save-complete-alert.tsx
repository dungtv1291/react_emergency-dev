import { closeGlobalDialog } from '@/global-state/store/use-global-dialog-store';
import { GlobalAlertDialogProps } from '@/global-state/types/global-alert-dialog';
import React from 'react';

export const TransferSaveCompleteAlert = ({ id }: GlobalAlertDialogProps) => {
  React.useEffect(() => {
    const timer = setTimeout(() => {
      closeGlobalDialog(id);
    }, 1000);

    return () => clearTimeout(timer);
  }, [id]);

  return (
    <div className='flex flex-col items-center justify-center gap-2'>
      <img src='/patient/images/check.png' alt='' className='w-24' />
      <h5 className='text-md font-bold text-[#419EFF]'>저장 완료</h5>
      <p className='text-sm'>정상적으로 저장을 완료하였습니다.</p>
    </div>
  );
};
