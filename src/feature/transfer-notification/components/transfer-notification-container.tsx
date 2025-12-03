import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger
} from '@/components/ui/dropdown-menu';
import { AlertCircle, Bell, Loader2 } from 'lucide-react';
import React from 'react';
import { useTransferNotification } from '../hooks/use-transfer-notification';
import { useTransferNotificationStore } from '../state/store/use-transfer-notification-store';
import { TransferNotification } from './transfer-notification';

export const TransferNotificationContainer = React.memo(() => {
  const { isLoading, isError } = useTransferNotification();

  const transferNotifications = useTransferNotificationStore(
    (state) => state.items
  );
  const unreadCount = Object.values(transferNotifications).filter(
    (item) => !item.isRead // isRead가 false인 경우 읽지 않은 알림
  ).length;

  const [isOpen, setIsOpen] = React.useState(false);

  if (isLoading || isError)
    return (
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <React.Fragment>
            <Bell size={20} />
          </React.Fragment>
        </DropdownMenuTrigger>
        <DropdownMenuContent className='w-56'>
          {isLoading && <Loader2 className='animate-spin' size={25} />}
          {isError && <AlertCircle size={25} />}
        </DropdownMenuContent>
      </DropdownMenu>
    );

  return (
    <TransferNotification
      isOpen={isOpen}
      setIsOpen={setIsOpen}
      notifications={transferNotifications}>
      {unreadCount > 0 && (
        <div
          onClick={() => setIsOpen((pre) => !pre)}
          className='text-[10px] !leading-[10px] cursor-pointer absolute -top-[2px] -right-[2px] h-[12px] min-w-[12px] px-[3px] flex items-center justify-center rounded-full bg-blue-500 text-white'>
          {unreadCount}
        </div>
      )}
    </TransferNotification>
  );
});
