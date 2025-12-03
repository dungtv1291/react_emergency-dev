import { Badge } from '@/components/ui/badge';
import { ChatMessage } from '@/feature/chat/schema/chat-message-schema';
import { convertChatTimeFormat } from '@/feature/chat/utils/time-format';
import { cn } from '@/lib/utils';
import { ChatBadge } from './chat-badge';

interface ChatCurrentTextMessageProps
  extends React.HTMLAttributes<HTMLDivElement> {
  message: ChatMessage;
  isCurrentUser: boolean;
}
export const ChatCurrentTextMessage = ({
  message,
  isCurrentUser,
  ...props
}: ChatCurrentTextMessageProps) => {
  const time = convertChatTimeFormat(message.createdAt);
  return (
    <div
      className={cn(
        'flex py-1 max-w-screen-lg',
        isCurrentUser ? 'ml-auto' : 'mr-auto pl-6',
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
            className='w-6 h-6 text-sm bg-[#5B5B5F] text-[#ACACB1]'
          />
        )}
      </div>
      {/* 보낸시간 , 메세지 */}
      <div className='flex flex-col items-center gap-1'>
        <Badge
          variant='outline'
          className={cn(
            'text-[#D5D5D5]',
            isCurrentUser ? 'ml-auto hidden' : 'mr-auto',
            'text-xs border-none p-0'
          )}>
          {message.senderName || ''}
        </Badge>

        <div
          className={cn(
            'rounded-xl border bg-card text-card-foreground shadow-sm relative',
            'max-w-[300px] w-fit',
            isCurrentUser
              ? 'self-end bg-[#3e4042] order-2'
              : 'self-start bg-[#8C1E22]'
          )}>
          <div className='p-2 text-sm break-words whitespace-pre-wrap'>
            {message.message || ''}
          </div>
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
