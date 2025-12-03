import { ChatMessage } from '../schema/chat-message-schema';

interface ChatCurrentRoomSystemMessageProps {
  message: ChatMessage;
}
export const ChatCurrentRoomSystemMessage = ({
  message
}: ChatCurrentRoomSystemMessageProps) => {
  return (
    <div className='flex w-full justify-center py-4'>
      <span className='bg-[#444444] px-4 py-1 w-auto rounded-full text-xs'>
        {message.message}
      </span>
    </div>
  );
};
