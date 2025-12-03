import { ChatMemberInvitationFlattenedSchema } from '@/feature/chat/schema/chat-member-invitation-schema';
import { createColumnHelper } from '@tanstack/react-table';

const columnHelper = createColumnHelper<ChatMemberInvitationFlattenedSchema>();

export const enableInviteColumnDef = [
  columnHelper.accessor('hospitalName', {
    id: 'hospitalName',
    header: '병원명',
    enableGrouping: true
  }),
  columnHelper.accessor('departmentName', {
    id: 'departmentName',
    enableGrouping: true,
    filterFn: 'includesString'
  }),
  columnHelper.accessor(
    (row) => {
      return row.members.map((member) => member.mberNm);
    },
    {
      id: 'members',
      filterFn: 'arrIncludesSome',
      enableGlobalFilter: true
    }
  )
];
