import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger
} from '@/components/ui/dropdown-menu';
import { ScrollArea, ScrollBar } from '@/components/ui/scroll-area';
import { openGlobalDialog } from '@/global-state/store/use-global-dialog-store';
import { TransferIncomingFormContainer } from '@/pages/transfer/form/emergency-power/incoming-form/transfer-incoming-form-container';
import React, { PropsWithChildren } from 'react';
import { TransferNotificationItem } from '../state/store/use-transfer-notification-store';
interface TransferNotificationProps extends PropsWithChildren {
  notifications: Record<string, TransferNotificationItem>;
  children: React.ReactNode;
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
}
export const TransferNotification = ({
  notifications,
  children,
  isOpen,
  setIsOpen
}: TransferNotificationProps) => {
  const values = Object.values(notifications).sort((a, b) => {
    return new Date(b.referrerDt).getTime() - new Date(a.referrerDt).getTime();
  });

  return (
    <DropdownMenu open={isOpen} onOpenChange={setIsOpen} modal={false}>
      <DropdownMenuTrigger asChild>
        <img
          src='/patient/images/ico_bell.png'
          alt=''
          className='relative cursor-pointer w-7'
        />
      </DropdownMenuTrigger>
      {children}
      <DropdownMenuContent className='min-w-[250px] bg-[#28282b]' align='end'>
        <ScrollArea className='h-[300px] py-4 px-2'>
          {values.length === 0 && (
            <DropdownMenuLabel className='text-muted-foreground'>
              알림 없음
            </DropdownMenuLabel>
          )}

          {/* 전원안읽음만 표기 */}
          {values.length > 0 &&
            values.map((item, idx) => (
              <React.Fragment key={item.id}>
                <DropdownMenuItem
                  key={item.id}
                  onClick={() => {
                    openGlobalDialog(TransferIncomingFormContainer, {
                      dialogContentProps: {
                        className:
                          'sm:h-[calc(100dvh-4rem)] flex flex-col max-h-[550px] overflow-auto max-w-lg custom-scrollbar p-4 [&>button]:bg-[#CCCCCC] [&>button]:opacity-40 [&>button]:rounded-full [&>button]:w-6 [&>button]:h-6 [&>button]:text-black gap-0'
                      },
                      defaultValues: item.full
                    });
                  }}>
                  <div className='flex items-center gap-2'>
                    <span className='self-start'>
                      <img
                        src='/patient/images/transfer_alert.png'
                        alt='Siren'
                        className='w-6'
                      />
                    </span>
                    <div className='flex flex-col gap-1'>
                      <p className='text-xs truncate'>
                        {item.requestHospitalName}의 전원알림 요청
                      </p>
                      <p className='text-xs text-muted-foreground'>
                        {' '}
                        {item.referrerDt}
                      </p>
                    </div>
                  </div>
                </DropdownMenuItem>
                {idx !== values.length - 1 && (
                  <DropdownMenuSeparator className='bg-[#454444]' />
                )}
              </React.Fragment>
            ))}
          <ScrollBar className='dark:bg-[#50505097]' />
        </ScrollArea>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};