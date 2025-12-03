import {
  SUPABASE_ANON_KEY,
  SUPABASE_URL
} from '@/components/@global/global-supabase-consumer-realtime';
import { AUTH_TOKEN_SESSION_STORAGE } from '@/utils/auth-storage-utils';
import {
  SupabaseChatMember,
  SupabaseChatMemberList
} from '../schema/supabase-chat-member-schema';
import { SupabaseChatMessage } from '../schema/supabase-chat-message-schema';
import { SupabaseChatRoom } from '../schema/supabase-chat-room-schema';

export const chatSupabaseMessageService = {
  sendMessage: async (data: SupabaseChatMessage) => {
    const accessToken = AUTH_TOKEN_SESSION_STORAGE.getAccessToken();
    try {
      const res = await fetch(`${SUPABASE_URL}/rest/v1/chat_msg`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${accessToken}`,
          apikey: SUPABASE_ANON_KEY,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(data)
      });
      return res;
    } catch (error) {
      console.error(error);
      throw error;
    }
  }
};
export const chatSupabaseMemberService = {
  insertMember: async (data: SupabaseChatMemberList) => {
    const accessToken = AUTH_TOKEN_SESSION_STORAGE.getAccessToken();
    try {
      const promises = data.map(async (member) => {
        const res = await fetch(`${SUPABASE_URL}/rest/v1/chat_mber`, {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${accessToken}`,
            apikey: SUPABASE_ANON_KEY,
            'Content-Type': 'application/json'
            //Prefer: 'resolution=merge-duplicates'
          },
          body: JSON.stringify(member)
        });
        if (!res.ok) {
          const errorBody = await res.text();
          throw new Error(
            `Insert failed for ${member.mber_id} - ${res.status} ${res.statusText}: ${errorBody}`
          );
        }
        return res;
      });
      return await Promise.all(promises);
    } catch (error) {
      console.error(error);
      throw error;
    }
  },
  updateMember: async (data: SupabaseChatMember) => {
    const accessToken = AUTH_TOKEN_SESSION_STORAGE.getAccessToken();
    try {
      const response = await fetch(`${SUPABASE_URL}/rest/v1/chat_mber`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${accessToken}`,
          apikey: SUPABASE_ANON_KEY,
          'Content-Type': 'application/json',
          Prefer: 'resolution=merge-duplicates,return=representation'
        },
        body: JSON.stringify(data)
      });
      if (!response.ok) {
        const errorBody = await response.text();
        throw new Error(
          `Failed to update chat member - ${response.status} ${response.statusText}: ${errorBody}`
        );
      }

      const resJson = await response.json();

      return resJson;
    } catch (error) {
      console.error(error);
      throw error;
    }
  }
};

// 채팅방을 생성해서 supabase에 insert해야 메시지 전송이 가능함
export const chatSupabaseRoomService = {
  createRoom: async (data: SupabaseChatRoom) => {
    const accessToken = AUTH_TOKEN_SESSION_STORAGE.getAccessToken();
    try {
      const res = await fetch(`${SUPABASE_URL}/rest/v1/chat_room`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${accessToken}`,
          apikey: SUPABASE_ANON_KEY,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(data)
      });
      return res;
    } catch (error) {
      console.error(error);
      throw error;
    }
  }
};
