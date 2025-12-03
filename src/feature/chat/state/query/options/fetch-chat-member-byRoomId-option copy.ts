import { authFetch } from '@/api/authService';
import {
  chatMemberRoomListSchema,
  ChatMemberRoomList
} from '@/feature/chat/schema/chat-member-room-schema';
import { createQueryOptions } from '@/global-state/query/create-query-option/create-query-option';
import { CreateQueryOptions } from '@/global-state/types/global-create-query-options';
import { CHAT_API_URL } from '@/routes/constant';
import { createQueryKey } from '@/tanstack-query-key/queryKey-factory';

const getChatMemberByRoomId = async <T>({
  schema,
  queryKey
}: CreateQueryOptions<T>) => {
  const [_key, __endPoint, roomId, __endPoint_2] = queryKey;

  try {
    const res = await authFetch(
      `${CHAT_API_URL}/${__endPoint}/${roomId}/${__endPoint_2}`,
      {
        method: 'GET'
      }
    );

    const validatedData = schema.parse(res);

    return validatedData;
  } catch (error) {
    throw error;
  }
};

export const chatMemberByRoomIdQueryOption = (roomId: string) =>
  createQueryOptions<ChatMemberRoomList>({
    schema: chatMemberRoomListSchema,
    queryKey: createQueryKey.chat.memberByRoomId(roomId),
    fn: getChatMemberByRoomId
  });
