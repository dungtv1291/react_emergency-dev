import { ScrollArea } from '@/components/ui/scroll-area';
import {
  ChatMemberInvitationFlattenedSchema,
  MemberInvitationSelectedSchema
} from '@/feature/chat/schema/chat-member-invitation-schema';
import { Row, Table } from '@tanstack/react-table';
import { Minus } from 'lucide-react';
import React from 'react';
import { MemberItem } from './member-item';

interface DepartmentRowProps {
  departmentRow: Row<ChatMemberInvitationFlattenedSchema>;
  table: Table<ChatMemberInvitationFlattenedSchema>;
  setSelectMembers: (members: MemberInvitationSelectedSchema[]) => void;
  selectMembers: MemberInvitationSelectedSchema[];
}

export const DepartmentRow = ({
  departmentRow,
  table,
  setSelectMembers,
  selectMembers
}: DepartmentRowProps) => {
  React.useEffect(() => {
    const globalFilter = table.getState().globalFilter;

    // 필터가 없으면 모든 부서를 닫음
    if (!globalFilter) {
      if (departmentRow.getIsExpanded()) {
        departmentRow.toggleExpanded();
      }
      return;
    }
    // 필터가 있을 때는 필터와 일치하는 부서만 펼침
    const shouldBeExpanded = table
      .getFilteredRowModel()
      .rows.some(
        (row) =>
          row.original.departmentName === departmentRow.original.departmentName
      );

    const isCurrentlyExpanded = departmentRow.getIsExpanded();

    if (shouldBeExpanded !== isCurrentlyExpanded) {
      table.setExpanded({ [departmentRow.id]: true });
    }
  }, [table.getState().globalFilter, departmentRow.id]);

  return (
    <div>
      <span
        role='button'
        className='flex items-center gap-1 w-full hover:opacity-80 pb-1 ml-4 mb-1'
        onClick={() => departmentRow.toggleExpanded()}>
        <p className='text-sm flex items-center dark:text-gray-300'>
          {departmentRow.getIsExpanded() ? (
            <div className='rounded-full w-4 h-4 bg-[#565656] flex items-center'>
              <Minus className='w-3 h-3' />
            </div>
          ) : (
            <img src="/patient/images/ico_medical.png" alt="병원과표시" className='w-3.5 h-3' />
          )}
        </p>
        <span className='text-sm'>{departmentRow.original.departmentName}</span>
      </span>
      {departmentRow.getIsExpanded() && (
        <ScrollArea className='grid grid-auto-rows-max gap-4 h-fit overflow-auto dark:bg-[#252526] 
        dark:shadow-[inset_0px_2px_3px_rgba(0,0,0,0.16),_0px_0px_2px_rgba(255,255,255,0.08)] w-[242px] 
        rounded-md pl-2 py-3 ml-0 mb-2.5'>
          <div className='flex flex-col gap-y-2.5'>
            {departmentRow.original.members.map((member) => (
              <MemberItem
                key={member.mberId}
                member={
                  {
                    ...member,
                    departmentNm: departmentRow.original.departmentName
                  }
                }
                table={table}
                setSelectMembers={setSelectMembers}
                selectMembers={selectMembers}
              />
            ))}
          </div>
        </ScrollArea>
      )}
    </div>
  );
};
