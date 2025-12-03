import { CHAT_MESSAGE_TYPE } from '../const/const-chat-message';
import { supabaseChatMessageSchema } from '../schema/supabase-chat-message-schema';
import { useMutateInsertSupabaseSendChatMessage } from '../state/mutate/use-mutate-insert-supabase-send-chat-message';
import { useMutatePostServerSendChatFiles } from '../state/mutate/use-mutate-post-server-send-chat-files';
import { useChatRoomStore } from '../state/store/use-chat-room-store';

export const useMutateSendFilesMessage = () => {
  const insertMessage = useMutateInsertSupabaseSendChatMessage();
  const sendFilesMessage = useMutatePostServerSendChatFiles({
    onSuccess: (data) => {
      const currentRoomId = useChatRoomStore.getState().currentRoomId;
      const message = {
        room_id: currentRoomId,
        msg_id: data.result.chatMessage.msgId,
        sender_id: data.result.chatMessage.senderId,
        msg_type: CHAT_MESSAGE_TYPE.FILE,
        created_at: data.result.chatMessage.createdAt
      };
      const validatedData = supabaseChatMessageSchema.parse(message);
      insertMessage.mutate(validatedData);
    },
    onError: (error) => {
      console.error('메시지 전송 실패:', error);
    }
  });

  const onSend = (files: File[]) => {
    const currentRoomId = useChatRoomStore.getState().currentRoomId;
    if (!currentRoomId) return;
    sendFilesMessage.mutate({
      roomId: currentRoomId,
      files
    });
  };

  return {
    onSend,
    isLoading: sendFilesMessage.isPending || insertMessage.isPending
  };
};
