import { CHAT_MESSAGE_TYPE } from '../const/const-chat-message';
import { supabaseChatMessageSchema } from '../schema/supabase-chat-message-schema';
import { useMutateInsertSupabaseSendChatMessage } from '../state/mutate/use-mutate-insert-supabase-send-chat-message';
import { useMutatePostServerSendChatMessage } from '../state/mutate/use-mutate-post-server-send-chat-message';
import { useChatRoomStore } from '../state/store/use-chat-room-store';
interface UseMutateSendTextMessageProps {
  message: string;
  setMessage: (message: string) => void;
}
export const useMutateSendTextMessage = ({
  message,
  setMessage
}: UseMutateSendTextMessageProps) => {
  const currentRoomId = useChatRoomStore((state) => state.currentRoomId);

  const insertMessage = useMutateInsertSupabaseSendChatMessage();
  const sendMessage = useMutatePostServerSendChatMessage({
    onSuccess: (data) => {
      // 성공 시 입력 필드 초기화
      setMessage('');

      const message = {
        room_id: currentRoomId,
        msg_id: data.result.chatMessage.msgId,
        sender_id: data.result.chatMessage.senderId,
        msg_type: CHAT_MESSAGE_TYPE[data.result.chatMessage.messageType],
        created_at: data.result.chatMessage.createdAt
      };

      const validatedData = supabaseChatMessageSchema.parse(message);
      insertMessage.mutate(validatedData);
    },
    onError: (error) => {
      console.error('메시지 전송 실패:', error);
    }
  });
  const handleSendMessage = () => {
    if (!message.trim() || !currentRoomId) {
      console.log('메시지가 비어있거나 roomId가 없음:', {
        message: message.trim(),
        currentRoomId
      });
      return;
    }

    console.log('sendMessage.mutate 실행 전:', {
      message: message.trim(),
      currentRoomId
    });

    sendMessage.mutate({
      roomId: currentRoomId,
      message: message,
      messageType: CHAT_MESSAGE_TYPE.TEXT
    });
  };

  return {
    handleSendMessage,
    isLoading: sendMessage.isPending || insertMessage.isPending
  };
};
