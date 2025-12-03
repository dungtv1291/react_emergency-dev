import { Button } from '@/components/ui/button';
import { ChevronDown } from 'lucide-react';
import { CHAT_MESSAGE_TYPE } from '../const/const-chat-message';
import { ChatMessage } from '../schema/chat-message-schema';
import { cn } from '@/lib/utils';

interface ChatCurrentRoomMessageNotificationProps {
  notificationMessage: ChatMessage;
  handleScrollToBottom: () => void;
}
export const ChatCurrentRoomMessageNotification = ({
  notificationMessage,
  handleScrollToBottom
}: ChatCurrentRoomMessageNotificationProps) => {
  return (
    <div className={cn('absolute bottom-4 left-1/2 -translate-x-1/2 max-w-[350px] w-auto',
      notificationMessage.messageType === CHAT_MESSAGE_TYPE.SYSTEM && 'w-auto'
    )}>
      <Button
        onClick={() => handleScrollToBottom()}
        className='rounded-full w-full dark:bg-[#3C3C40] border border-[#4D4D4D] backdrop-blur-lg h-auto shadow-xl  animate-bounce-chat-notify'>
        <div className='flex items-center gap-2 w-full'>
          {notificationMessage.messageType === CHAT_MESSAGE_TYPE.SYSTEM ? (
            <div className='flex item-center overflow-hidden gap-2'>
              <span className='font-bold text-xs text-foreground '>
                {notificationMessage?.message}
              </span>
            </div>
          ) : (
            <div className='flex item-center overflow-hidden gap-2'>
              <span className='font-bold text-xs text-foreground '>
                {notificationMessage?.senderName} :
              </span>
              <span className='text-xs truncate max-w-36 text-muted-foreground'>
                {notificationMessage?.message}
              </span>
            </div>
          )}
          <ChevronDown className='w-4 h-4 ml-4 dark:text-gray-300 flex-shrink-0' />
        </div>
      </Button>
    </div>
  );
};
