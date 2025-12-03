import { cn } from '@/lib/utils';
import { ChatMember } from '../schema/chat-member-schema';
import { generateChatRoomTitle } from '../utils/chat-room-title-generator';
import { ChatBadge } from './chat-badge';
import { ChatTransferRoomTooltip } from './chat-transfer-room-tooltip';
import { ChatUnreadCount } from './chat-unread-count';

interface UserInfo {
  hospitalId?: string | null;
  prmdId?: string | null;
}

interface ChatRoomListProps {
  badgeLabel: string | null;
  name: string;
  lastMessage: string | null;
  timestamp: string | null;
  onSelectChatRoom?: () => void;
  isSelected?: boolean;
  children?: React.ReactNode;
  isExpanded: boolean;
  unreadMessageCount?: number;
  members?: ChatMember[];
  userInfo?: UserInfo | null;
}

export const ChatRoomList: React.FC<ChatRoomListProps> = ({
  badgeLabel,
  name,
  lastMessage,
  timestamp,
  onSelectChatRoom,
  isSelected,
  children,
  isExpanded,
  members,
  userInfo,
  unreadMessageCount
}) => {
  const displayTitle = generateChatRoomTitle(
    name,
    members || [],
    userInfo || null
  );

  return (
    <ChatTransferRoomTooltip
      roomName={name}
      members={members}
      isExpanded={isExpanded}>
      <div className='hover:bg-black hover:bg-opacity-20 group/chat-message'>
        <div
          className={cn(
            'flex items-center justify-between gap-2 py-2 cursor-pointer rounded-sm relative',
            isExpanded ? 'px-7 ml-3' : 'h-14 ml-[25px]',
            // 현재 채팅 중인 방 활성화
            isSelected
              ? ' opacity-40 text-white/30'
              : 'dark:text-gray-300 group-hover/chat-message:opacity-100 group-hover/chat-message:text-white'
          )}
          onClick={onSelectChatRoom}>
          <ChatBadge badgeLabel={badgeLabel ?? displayTitle?.substring(0, 2)} />
          <div className='flex-1 min-w-0'>
            <div className='flex items-center justify-between'>
              {/* 방 제목 */}
              <span className='font-medium max-w-[260px] truncate'>
                {displayTitle}
              </span>
              {/* 방 마지막 메시지 시간 */}
              <span className='text-xs'>{timestamp}</span>
            </div>
            <div className='flex items-center justify-between mt-1'>
              <span className='text-sm max-w-[270px] truncate'>
                {lastMessage}
              </span>

              {!!unreadMessageCount && unreadMessageCount > 0 && (
                <span className={cn(!isExpanded && `absolute left-0 bottom-2`)}>
                  <ChatUnreadCount count={unreadMessageCount} />
                </span>
              )}
            </div>
            {children}
          </div>
        </div>
      </div>
    </ChatTransferRoomTooltip>
  );
};
