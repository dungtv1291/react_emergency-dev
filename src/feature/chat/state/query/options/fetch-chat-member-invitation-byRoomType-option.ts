import { authFetch } from '@/api/authService';
import {
  chatMemberInvitationResponseSchema,
  ChatMemberInvitationResponseSchema
} from '@/feature/chat/schema/chat-member-invitation-schema';
import { createQueryOptions } from '@/global-state/query/create-query-option/create-query-option';
import { CreateQueryOptions } from '@/global-state/types/global-create-query-options';
import { CHAT_API_URL } from '@/routes/constant';
import { createQueryKey } from '@/tanstack-query-key/queryKey-factory';

const getChatMemberInvitationByRoomType = async <T>({
  schema,
  queryKey
}: CreateQueryOptions<T>) => {
  const [_key, __endPoint, roomType, __endPoint_2] = queryKey;

  try {
    const p = new URLSearchParams({
      roomType: roomType as string
    });
    const res = await authFetch(
      `${CHAT_API_URL}/${__endPoint}/${__endPoint_2}?${p.toString()}`,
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

export const chatMemberInvitationByRoomTypeQueryOption = (roomType: string) =>
  createQueryOptions<ChatMemberInvitationResponseSchema>({
    schema: chatMemberInvitationResponseSchema,
    queryKey: createQueryKey.chat.enableInviteMemberByRoomType(roomType),
    fn: getChatMemberInvitationByRoomType
  });
