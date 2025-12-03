import { MessageCircleOff } from 'lucide-react';

import {
  chatRoomStoreMethods,
  useChatRoomStore
} from '../state/store/use-chat-room-store';

import { ChatCurrentRoomBottom } from './chat-current-room-bottom';
import { ChatCurrentRoomMessageList } from './chat-current-room-message-list';
import { ChatCurrentRoomTop } from './chat-current-room-top';
import { EmptyChatRoom } from './empty-chat-room';
import { formatDateYMDHMSWithTimezone } from '@/utils/date-format';

export const ChatCurrentRoom = () => {
  const currentRoomId = useChatRoomStore((state) => state.currentRoomId);

  const getCurrentRoom = chatRoomStoreMethods.getCurrentRoom();
  // const { setCurrentRoomId } = chatRoomStoreMethods;

  const currentRoom = currentRoomId ? getCurrentRoom : null;

  if (!currentRoomId || !currentRoom) {
    return (
      <EmptyChatRoom
        title='채팅방을 선택해주세요'
        icon={MessageCircleOff}
        description='대화를 시작하려면 왼쪽 메뉴에서 채팅방을 선택하세요.'
      />
    );
  }

  const expired = () => {
    return currentRoom
      ? new Date(currentRoom.expireAt ?? '').getTime() <
          new Date(formatDateYMDHMSWithTimezone()).getTime()
      : false;
  };

  // Automatically clear the current room if it has expired
  // React.useEffect(() => {
  //   if (expired && currentRoomId) {
  //     setCurrentRoomId(null); // Clear the current room from the store
  //   }
  // }, [expired, currentRoomId, setCurrentRoomId]);

  // TYPE GUARD && SITUATION OF EXCEPTION !!

  return (
    <div className='flex-grow flex flex-col h-full relative w-0'>
      {/* Header */}
      <div className='flex flex-col lg:relative'>
        <ChatCurrentRoomTop roomId={currentRoomId} />
        {/* Messages */}
        <div>
          <ChatCurrentRoomMessageList currentRoomId={currentRoomId} />
        </div>
        {/* Input/File Upload */}
        <ChatCurrentRoomBottom expired={expired()} />
      </div>
    </div>
  );
};
