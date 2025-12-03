import { createMutateKey } from '@/tanstack-query-key/mutatekey-factory';
import { useMutation, UseMutationOptions } from '@tanstack/react-query';
import { RequestChatFiles } from '../../schema/chat-file-schema';
import { ResponseChatMessage } from '../../schema/chat-message-schema';
import { chatServerMessageService } from '../../service/chat-server-service';

export const useMutatePostServerSendChatFiles = (
  options?: UseMutationOptions<ResponseChatMessage, Error, RequestChatFiles>
) => {
  return useMutation<ResponseChatMessage, Error, RequestChatFiles>({
    mutationFn: chatServerMessageService.sendFilesMessage,
    mutationKey: createMutateKey.chat.sendFilesMessage(),
    ...options
  });
};
