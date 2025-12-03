import { Badge } from '@/components/ui/badge';
import { ChatMessage } from '@/feature/chat/schema/chat-message-schema';
import { convertChatTimeFormat } from '@/feature/chat/utils/time-format';
import { cn } from '@/lib/utils';
import { ChatBadge } from './chat-badge';
import { ChatFileGrid } from './chat-file-grid';

interface ChatCurrentFileMessageProps
  extends React.HTMLAttributes<HTMLDivElement> {
  message: ChatMessage;
  isCurrentUser: boolean;
}

export const ChatCurrentFileMessage = ({
  message,
  isCurrentUser,
  ...props
}: ChatCurrentFileMessageProps) => {
  const time = convertChatTimeFormat(message.createdAt);

  return (
    <div
      className={cn(
        'flex py-1 max-w-screen-lg',
        isCurrentUser ? 'ml-auto' : 'mr-auto pl-5',
        props.className
      )}>
      {/* 보낸사람 정보 */}
      <div
        className={cn(
          'flex items-center',
          isCurrentUser ? '' : 'self-start pl-4 mr-1'
        )}>
        {!isCurrentUser && (
          <ChatBadge
            badgeLabel={message.senderName?.charAt(0).toUpperCase() || ''}
            className='w-7 h-7 text-sm bg-[#5B5B5F] text-[#ACACB1]'
          />
        )}
      </div>
      {/* 보낸시간 , 메세지 */}
      <div className='flex flex-col items-center gap-1'>
        <Badge
          variant='outline'
          className={cn(
            'text-[#D5D5D5]',
            isCurrentUser ? 'ml-auto hidden' : 'mr-auto mb-1',
            'text-xs border-none p-0'
          )}>
          {message.senderName || ''}
        </Badge>

        <div
          className={cn(
            'rounded-xl relative',
            'max-w-[260px] w-fit',
            isCurrentUser ? 'self-end order-2' : 'self-start'
          )}>
          {message.fileInfo && <ChatFileGrid files={message.fileInfo} />}
        </div>
        {/* 보낸시간 */}
        <div
          className={cn(
            'text-xs text-muted-foreground order-3',
            isCurrentUser ? 'self-end' : 'self-start'
          )}>
          <time>{time}</time>
        </div>
      </div>
    </div>
  );
};
