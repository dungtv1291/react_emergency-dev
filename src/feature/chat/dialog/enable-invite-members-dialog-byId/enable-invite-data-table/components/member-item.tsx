import { CHAT_MEMBER_ICON } from '@/feature/chat/const/const-chat-member';
import {
  ChatMemberInvitationFlattenedSchema,
  MemberInvitationSelectedSchema,
} from '@/feature/chat/schema/chat-member-invitation-schema';
import { Table } from '@tanstack/react-table';
import { Minus, Plus } from 'lucide-react';

interface MemberItemProps {
  member: MemberInvitationSelectedSchema;
  table: Table<ChatMemberInvitationFlattenedSchema>;
  setSelectMembers: (members: MemberInvitationSelectedSchema[]) => void;
  selectMembers: MemberInvitationSelectedSchema[];
}

export const MemberItem = ({
  member,
  setSelectMembers,
  selectMembers,
}: MemberItemProps) => {
  const isSelectedMember = selectMembers.find(
    (f) => f.mberId === member.mberId
  );
  return (
    <span
      role='button'
      key={member.mberId}
      className={`text-sm flex items-center gap-1 border border-[#555555] dark:text-gray-300
        w-fit ml-1 rounded-xl pr-[8px] p-3 py-1 ${
          selectMembers.some((id) => id.mberId === member.mberId)
            ? 'bg-[#434343] opacity-40'
            : ''
        }`}
      onClick={() => {
        setSelectMembers(
          selectMembers.some((id) => id.mberId === member.mberId)
            ? selectMembers.filter((id) => id.mberId !== member.mberId)
            : [...selectMembers, member]
        );
      }}>
      <img
        src={
          CHAT_MEMBER_ICON[member.roleNm as keyof typeof CHAT_MEMBER_ICON] ||
          CHAT_MEMBER_ICON.OTHER
        }
        className='!w-3 dark:text-[#969696]'
      />
      <span className='text-xs dark:text-gray-300'>{member.mberNm}</span>
      <span>{isSelectedMember ? <Minus size={8} /> : <Plus size={8} />}</span>
    </span>
  );
};
