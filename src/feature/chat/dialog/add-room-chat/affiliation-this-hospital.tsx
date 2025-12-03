import { Plus } from 'lucide-react';
import {
  MemberSchema,
  ChatMemberInvitationSchema,
} from '@/feature/chat/schema/chat-member-invitation-schema';
import { isExpandedDepartment } from '../../utils/add-room-chat';
import { CHAT_MEMBER_ICON } from '../../const/const-chat-member';
type SelectedMemberType = MemberSchema & { hospitalName: string; departmentName: string };
type Props = {
  data: ChatMemberInvitationSchema | null;
  expandedDepartment: { hospitalId: string; departmentId: string }[];
  addUser: (user: SelectedMemberType) => void;
  toggleDepartment: (hospitalId: string, departmentId: string) => void;
};

export default function AffiliationThisHospital({
  data,
  expandedDepartment,
  addUser,
  toggleDepartment,
}: Props) {
  return (
    <div className='space-y-3'>
      {data && data?.departments && data?.departments.map((department) => (
        <div key={department.departmentId}>
          {/* Department Header */}
          <button
            onClick={(e) => {
              e.preventDefault();
              toggleDepartment(data.hospitalId, department.departmentId)
            }}
            className='flex items-center justify-start text-left px-2 hover:bg-gray-800 rounded-lg transition-colors'>
            <img src='/patient/images/ico_medical.png' className='!w-4 dark:text-[#969696] mr-2' />
            <span className='text-[14px] text-nowrap text-[#F0F0F0]'>
              {department.departmentName}
            </span>
          </button>

          {/* Doctors List */}
          {isExpandedDepartment(data.hospitalId, department.departmentId, expandedDepartment) && department.members.length > 0 && (
            <div className='ml-7 mt-2 space-y-2'>
              <div className='flex flex-wrap gap-2'>
                {department.members.map((member) => (
                  <div
                    key={member.mberId}
                    className='flex items-center bg-gray-800 rounded-full px-2 py-1 border border-gray-700 text-nowrap cursor-pointer hover:bg-[#39393D]'
                    onClick={() => addUser({
                      ...member,
                      hospitalName: data.hospitalName,
                      departmentName: department.departmentName,
                    })}>
                    <img src={CHAT_MEMBER_ICON[member.roleNm as keyof typeof CHAT_MEMBER_ICON] || CHAT_MEMBER_ICON.OTHER} className='!w-4 dark:text-[#969696] mr-2' />
                    <span className='text-[14px] text-[#F0F0F0]'>
                      {member.mberNm}
                    </span>
                    <Plus
                      className='flex-shrink-0 ml-1 text-[#F0F0F0]'
                      size={16}
                    />
                  </div>
                ))}
              </div>
            </div>
          )}
          {/* Empty state for departments with no doctors */}
          {isExpandedDepartment(data.hospitalId, department.departmentId, expandedDepartment) && department.members.length === 0 && (
            <div className='ml-7 mt-2 py-2 px-3 text-sm text-gray-500'>
              의료진이 없습니다
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
