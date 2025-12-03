import { authFetch } from '@/api/authService';
import {
  ChatMessageList,
  chatMessageListSchema
} from '@/feature/chat/schema/chat-message-schema';
import { createQueryOptions } from '@/global-state/query/create-query-option/create-query-option';
import { CreateQueryOptions } from '@/global-state/types/global-create-query-options';
import { CHAT_API_URL } from '@/routes/constant';
import { createQueryKey } from '@/tanstack-query-key/queryKey-factory';

const getChatRoomFileList = async <T>({
  schema,
  queryKey
}: CreateQueryOptions<T>) => {
  const [_key, _endPoint, roomId, __endPoint2] = queryKey;
  try {
    const res = await authFetch(
      `${CHAT_API_URL}/${_endPoint}/${roomId}/${__endPoint2}`,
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

export const chatRoomFileListQueryOption = (roomId: string | null) =>
  createQueryOptions<ChatMessageList>({
    schema: chatMessageListSchema,
    queryKey: roomId ? createQueryKey.chat.filesByRoomId(roomId) : [],
    fn: getChatRoomFileList
  });
