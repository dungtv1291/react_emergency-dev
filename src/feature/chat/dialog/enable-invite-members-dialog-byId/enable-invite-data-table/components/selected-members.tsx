import { ScrollArea } from '@/components/ui/scroll-area';
import { CHAT_MEMBER_ICON } from '@/feature/chat/const/const-chat-member';
import { MemberInvitationSelectedSchema } from '@/feature/chat/schema/chat-member-invitation-schema';
import { X } from 'lucide-react';

interface SelectedMembersProps {
  selectMembers: MemberInvitationSelectedSchema[];
  setSelectMembers: (members: MemberInvitationSelectedSchema[]) => void;
}
export const SelectedMembers = ({
  selectMembers,
  setSelectMembers
}: SelectedMembersProps) => {
  console.log(selectMembers);

  return (
    <div className='flex-1 flex flex-col gap-2'>
      <span className='font-bold text-sm dark:text-gray-300'>선택된 멤버</span>

      <div className='flex flex-col gap-2'>
        <ScrollArea className='overflow-auto bg-[#29292c] rounded-md h-[430px] px-2 py-4'>
          {selectMembers.length === 0 && (
            <span className='text-sm dark:text-[#b0b0b0]'>
              선택된 멤버가 없습니다.
            </span>
          )}
          <div className='flex flex-col gap-y-2.5'>
            {selectMembers.map((member) => (
              <span
                key={member.mberId}
                className='flex items-center gap-3 
              border border-[#565656] rounded-2xl p-2 py-1 w-fit text-xs dark:text-[#888888]'>
                <img
                  src={
                    CHAT_MEMBER_ICON[
                      member.roleNm as keyof typeof CHAT_MEMBER_ICON
                    ] || CHAT_MEMBER_ICON.OTHER
                  }
                  className='!w-3 dark:text-[#969696]'
                />
                {member.mberNm} / {member.departmentNm}
                <span className='rounded-full bg-[#565656] w-4 h-4 flex items-center'>
                  <X
                    className='w-2.5 h-2.5 cursor-pointer'
                    onClick={() => {
                      setSelectMembers(
                        selectMembers.filter(
                          (id) => id.mberId !== member.mberId
                        )
                      );
                    }}
                  />
                </span>
              </span>
            ))}
          </div>
        </ScrollArea>
      </div>
    </div>
  );
};
