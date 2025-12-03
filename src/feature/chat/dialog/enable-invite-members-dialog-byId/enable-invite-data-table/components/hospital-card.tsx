
import {
  ChatMemberInvitationFlattenedSchema,
  MemberInvitationSelectedSchema,
} from '@/feature/chat/schema/chat-member-invitation-schema';
import { Row, Table } from '@tanstack/react-table';
import { DepartmentRow } from './department-row';

interface HospitalCardProps {
  row: Row<ChatMemberInvitationFlattenedSchema>;
  table: Table<ChatMemberInvitationFlattenedSchema>;
  setSelectMembers: (members: MemberInvitationSelectedSchema[]) => void;
  selectMembers: MemberInvitationSelectedSchema[];
}

export const HospitalCard = ({
  row,
  table,
  setSelectMembers,
  selectMembers
}: HospitalCardProps) => {
  return (
    <div className='rounded-lg pl-3 py-3 pr-5'>
      <div className='font-semibold text-sm mb-1.5 flex gap-1 items-center dark:text-gray-300'>
        <img src='/patient/images/ico_pin.png' alt='병원위치' className='w-3.5' />
        {row.original.hospitalName}
      </div>
      <div className='space-y-1 w-full'>
        {row.subRows.map((departmentRow) => (
          <DepartmentRow
            key={departmentRow.id}
            departmentRow={departmentRow}
            table={table}
            setSelectMembers={setSelectMembers}
            selectMembers={selectMembers}
          />
        ))}
      </div>
    </div>
  );
};
