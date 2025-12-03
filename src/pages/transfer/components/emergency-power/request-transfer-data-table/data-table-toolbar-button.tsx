import { Button } from '@/components/ui/button';
import { openGlobalDialog } from '@/global-state/store/use-global-dialog-store';
import React from 'react';
import { TransferRequestForm } from '../../../form/emergency-power/request-form/transfer-request-form';

export const RequestDataTableToolbarButton = React.memo(() => {
  return (
    <Button
      variant={'link'}
      size={'sm'}
      className='border bg-[#8C1E22] text-white'
      onClick={() =>
        openGlobalDialog(TransferRequestForm, {
          dialogContentProps: {
            className:
              'sm:h-[calc(100dvh-3.2rem)] flex flex-col max-h-[780px]  overflow-auto max-w-5xl custom-scrollbar p-4 [&>button]:bg-[#CCCCCC] [&>button]:opacity-40 [&>button]:rounded-full [&>button]:w-6 [&>button]:h-6 [&>button]:text-black gap-0'
          },
          transferType: 'EMERGENCY'
        })
      }>
      등록
    </Button>
  );
});
