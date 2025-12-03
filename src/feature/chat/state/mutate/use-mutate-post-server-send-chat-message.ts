import { useMutation, UseMutationOptions } from '@tanstack/react-query';
import {
  RequestChatMessage,
  ResponseChatMessage
} from '../../schema/chat-message-schema';
import { chatServerMessageService } from '../../service/chat-server-service';

/**
 * 채팅 메시지 전송을 위한 mutation hook
 */
export const useMutatePostServerSendChatMessage = (
  options?: UseMutationOptions<ResponseChatMessage, Error, RequestChatMessage>
) => {
  return useMutation<ResponseChatMessage, Error, RequestChatMessage>({
    mutationFn: chatServerMessageService.sendMessage,
    ...options
  });
};
