import {
  ChatMemberInvitationFlattenedSchema,
  MemberInvitationSelectedSchema
} from '@/feature/chat/schema/chat-member-invitation-schema';
import { Table } from '@tanstack/react-table';
import { HospitalCard } from './components/hospital-card';
import { ScrollArea } from '@/components/ui/scroll-area';

interface EnableInviteDataTableRowsProps {
  table: Table<ChatMemberInvitationFlattenedSchema>;
  setSelectMembers: (members: MemberInvitationSelectedSchema[]) => void;
  selectMembers: MemberInvitationSelectedSchema[];
}

export const EnableInviteDataTableRows = ({
  table,
  setSelectMembers,
  selectMembers
}: EnableInviteDataTableRowsProps) => {
  const rows = table.getRowModel().rows;

  return (
    <div className='space-y-2 flex-1'>
      {<h4 className='text-sm font-bold ml-1 dark:text-gray-300'>초대목록</h4>}
      <ScrollArea className='overflow-auto bg-[#29292c] rounded-md h-[430px] pr-2'>
        {rows.length === 0 && (
          <div className='pl-3 py-4'>
            <span className='text-sm dark:text-[#b0b0b0]'>검색결과가 없습니다.</span>
          </div>
        )}
        {rows.map((row) => (
          <HospitalCard
            key={row.id}
            row={row}
            table={table}
            setSelectMembers={setSelectMembers}
            selectMembers={selectMembers}
          />
        ))}
      </ScrollArea>
    </div>
  );
};
