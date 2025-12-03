import { authFetch } from '@/api/authService';
import {
  ChatRoomList,
  chatRoomListSchema
} from '@/feature/chat/schema/chat-room-schema';
import { createQueryOptions } from '@/global-state/query/create-query-option/create-query-option';
import { CreateQueryOptions } from '@/global-state/types/global-create-query-options';
import { CHAT_API_URL } from '@/routes/constant';
import { createQueryKey } from '@/tanstack-query-key/queryKey-factory';

const getChatRoomList = async <T>({
  schema,
  queryKey
}: CreateQueryOptions<T>) => {
  const [_key, endPoint] = queryKey;
  try {
    const res = await authFetch(`${CHAT_API_URL}/${endPoint}`, {
      method: 'GET'
    });

    const validatedData = schema.parse(res);

    return validatedData;
  } catch (error) {
    throw error;
  }
};

export const chatRoomListQueryOption = createQueryOptions<ChatRoomList>({
  schema: chatRoomListSchema,
  queryKey: createQueryKey.chat.room(),
  fn: getChatRoomList
});
