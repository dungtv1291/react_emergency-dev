import {
  ChatMemberInvitationFlattenedSchema,
  MemberInvitationSelectedSchema,
} from '@/feature/chat/schema/chat-member-invitation-schema';
import {
  ColumnDef,
  getCoreRowModel,
  getExpandedRowModel,
  getFilteredRowModel,
  getGroupedRowModel,
  useReactTable
} from '@tanstack/react-table';
import React from 'react';
import { SelectedMembers } from './components/selected-members';
import { SendButton } from './components/send-button';
import { EnableInviteDataTableRows } from './enable-invite-data-table-rows';
import { EnableInviteDataTableToolbar } from './enable-invite-data-table-toolbar';

interface EnableInviteDataTableProps {
  data: ChatMemberInvitationFlattenedSchema[];
  columns: ColumnDef<ChatMemberInvitationFlattenedSchema>[];
  roomId: string;
  dialogId: string;
}

export const EnableInviteDataTable = ({
  data,
  columns,
  roomId,
  dialogId
}: EnableInviteDataTableProps) => {
  const [grouping] = React.useState(['hospitalName', 'departmentName']);
  const [expanded, setExpanded] = React.useState({});
  const [selectMembers, setSelectMembers] = React.useState<MemberInvitationSelectedSchema[]>([]);
  const table = useReactTable({
    data,
    columns,
    state: {
      grouping,
      expanded
    },
    onExpandedChange: setExpanded,
    getExpandedRowModel: getExpandedRowModel(),
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getGroupedRowModel: getGroupedRowModel(),
    autoResetExpanded: false,
    getColumnCanGlobalFilter: () => true,
    enableGlobalFilter: true,
    enableGrouping: true,
    enableExpanding: true
  });

  return (
    <React.Fragment>
      <EnableInviteDataTableToolbar table={table} />
      <div className='grid grid-cols-[270px_270px] gap-3'>
        <EnableInviteDataTableRows
          table={table}
          setSelectMembers={setSelectMembers}
          selectMembers={selectMembers}
        />
        <SelectedMembers
          selectMembers={selectMembers}
          setSelectMembers={setSelectMembers}
        />
      </div>
      <SendButton
        selectMembers={selectMembers}
        roomId={roomId}
        dialogId={dialogId}
      />
    </React.Fragment>
  );
};
