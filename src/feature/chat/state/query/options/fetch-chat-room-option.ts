import { authFetch } from '@/api/authService';
import {
  ChatRoom,
  chatRoomSchema
} from '@/feature/chat/schema/chat-room-schema';
import { createQueryOptions } from '@/global-state/query/create-query-option/create-query-option';
import { CreateQueryOptions } from '@/global-state/types/global-create-query-options';
import { CHAT_API_URL } from '@/routes/constant';
import { createQueryKey } from '@/tanstack-query-key/queryKey-factory';

const getChatRoom = async <T>({ schema, queryKey }: CreateQueryOptions<T>) => {
  const [_key, endPoint, roomId] = queryKey;

  try {
    const res = await authFetch(`${CHAT_API_URL}/${endPoint}/${roomId}`, {
      method: 'GET'
    });
    const validatedData = schema.safeParse(res);

    return validatedData.data as T;
  } catch (error) {
    throw error;
  }
};

export const chatRoomQueryOption = (roomId: string) =>
  createQueryOptions<ChatRoom>({
    schema: chatRoomSchema,
    queryKey: createQueryKey.chat.roomById(roomId),
    fn: getChatRoom
  });
