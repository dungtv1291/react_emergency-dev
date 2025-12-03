import React from 'react';

import { useMutateSendTextMessage } from '@/feature/chat/hooks/use-mutate-send-text-message';
import { ChatFileUpload } from './chat-file-upload';
import { ChatMessageInput } from './chat-message-input';
import { ChatSendButton } from './chat-send-button';
import { ChatVideoUpload } from './chat-video-upload';
interface ChatCurrentRoomMessageBottomProps {
  expired: boolean;
}

export const ChatCurrentRoomBottom = ({
  expired
}: ChatCurrentRoomMessageBottomProps) => {
  const [message, setMessage] = React.useState('');

  const { handleSendMessage } = useMutateSendTextMessage({
    message,
    setMessage
  });

  return (
    <div className='border bg-[#303134] text-card-foreground shadow-sm p-2'>
      <div className='flex items-center gap-2 border-b border-b-[#525252] pb-1 h-16'>
        <ChatMessageInput
          disabled={expired}
          message={
            expired
              ? '이 채팅방은 만료되어 더 이상 메시지를 보낼 수 없습니다.'
              : message
          }
          setMessage={setMessage}
          handleSendMessage={handleSendMessage}
        />
        <ChatSendButton
          disabled={expired}
          handleSendMessage={handleSendMessage}
        />
      </div>
      <div className='flex items-center'>
        <span className='[&_svg]:size-5 text-[#909090]'>
          <ChatVideoUpload disabled={expired} />
        </span>
        <span className='[&_svg]:size-5 text-[#909090]'>
          <ChatFileUpload disabled={expired} />
        </span>
      </div>
    </div>
  );
};
