import { X } from 'lucide-react';
import { MemberSchema } from '@/feature/chat/schema/chat-member-invitation-schema';
import { CHAT_MEMBER_ICON } from '../../const/const-chat-member';
type SelectedMemberType = MemberSchema & { hospitalName: string; departmentName: string };
type Props = {
  data: SelectedMemberType[];
  removeUser: (mberId: string) => void;
};

export default function ListSelectedUsers({ data = [], removeUser }: Props) {
  return (
    <div className='h-[160px] max-h-[160px] p-4 border border-[#444444] rounded-md overflow-y-auto custom-scrollbar custom-scrollbar-thin'>
      <div className='flex flex-col items-start space-y-2 '>
        {data.map((member) => (
          <div
            key={member.mberId}
            className='flex items-center justify-between py-1 px-3 bg-gray-800 text-[14px] text-[#F0F0F0] text-nowrap rounded-full'>
            <div className='flex items-center'>
            <img src={CHAT_MEMBER_ICON[member.roleNm as keyof typeof CHAT_MEMBER_ICON] || CHAT_MEMBER_ICON.OTHER} className='!w-4 dark:text-[#969696] mr-2' />
              <span className='text-[14px]'>{member.mberNm}</span>
              <span className='text-[12px] text-gray-400 ml-2'>
                {member.hospitalName} / {member.departmentName}
              </span>
            </div>
            <button
              onClick={() => removeUser(member.mberId)}
              className='text-gray-400 hover:text-white'>
              <X className='ml-2' size={13} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
