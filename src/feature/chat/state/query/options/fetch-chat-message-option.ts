import { authFetch } from '@/api/authService';
import {
  ChatMessage,
  chatMessageSchema
} from '@/feature/chat/schema/chat-message-schema';
import { createQueryOptions } from '@/global-state/query/create-query-option/create-query-option';
import { CreateQueryOptions } from '@/global-state/types/global-create-query-options';
import { CHAT_API_URL } from '@/routes/constant';
import { createQueryKey } from '@/tanstack-query-key/queryKey-factory';

const getChatMessage = async <T>({
  schema,
  queryKey
}: CreateQueryOptions<T>) => {
  const [_key, endPoint, messageId] = queryKey;

  try {
    const res = await authFetch(`${CHAT_API_URL}/${endPoint}/${messageId}`, {
      method: 'GET'
    });

    const validatedData = schema.parse(res);

    return validatedData;
  } catch (error) {
    throw error;
  }
};

export const chatMessageQueryOption = (messageId: string) =>
  createQueryOptions<ChatMessage>({
    schema: chatMessageSchema,
    queryKey: createQueryKey.chat.messageById(messageId),
    fn: getChatMessage
  });
