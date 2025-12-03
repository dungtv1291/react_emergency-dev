import { authFetch } from '@/api/authService';
import {
  chatMemberInvitationResponseSchema,
  ChatMemberInvitationResponseSchema
} from '@/feature/chat/schema/chat-member-invitation-schema';
import { createQueryOptions } from '@/global-state/query/create-query-option/create-query-option';
import { CreateQueryOptions } from '@/global-state/types/global-create-query-options';
import { CHAT_API_URL } from '@/routes/constant';
import { createQueryKey } from '@/tanstack-query-key/queryKey-factory';

const getChatMemberInvitationByRoomId = async <T>({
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

export const chatMemberInvitationByRoomIdQueryOption = (roomId: string) =>
  createQueryOptions<ChatMemberInvitationResponseSchema>({
    schema: chatMemberInvitationResponseSchema,
    queryKey: createQueryKey.chat.enableInviteMemberByRoomId(roomId),
    fn: getChatMemberInvitationByRoomId
  });
