import { DataTableColumnHeader } from '@/components/@global/global-data-table-column-header';
import { Switch } from '@/components/ui/switch';
import { MembershipListDataSchema } from '@/domain/membership/schema/membership-list-shema';
import { createColumnHelper } from '@tanstack/react-table';
import dayjs from 'dayjs'; 

const columnHelper = createColumnHelper<MembershipListDataSchema>();

export const membershipColumnDef = (onApprovedChange?: (id: string, approved: string) => void) => [
  columnHelper.accessor(() => `000`, {
    id: 'id',
    header: ({ column }) => (
      <DataTableColumnHeader
        column={column}
        className='justify-start'
        title='순번'
      />
    ),
    cell: () => (
      <div className='text-left whitespace-nowrap overflow-hidden text-ellipsis'>
        <div className='max-w-[68px] xl:max-w-full truncate'>
          {/* {row.original.memberID} */}
          000
        </div>
      </div>
    ),
    enableSorting: true,
  }),

  columnHelper.accessor((row) => `${row.memberName}`, {
    id: 'name',
    header: ({ column }) => (
      <DataTableColumnHeader
        column={column}
        className='justify-start'
        title='이름'
      />
    ),
    cell: ({ row }) => {
      return (
        <div className='text-left whitespace-nowrap'>
          {row.original.memberName}
        </div>
      );
    },
    enableSorting: true,
  }),

  columnHelper.accessor((row) => `${row.mobile}`, {
    id: 'phone',
    header: ({ column }) => (
      <DataTableColumnHeader
        column={column}
        className='justify-start'
        title='전화'
      />
    ),
    cell: ({ row }) => {
      return (
        <div className='text-left whitespace-nowrap'>
          {row.original.mobile}
        </div>
      );
    },
    enableSorting: true,
  }),
  columnHelper.accessor((row) => `${row.memberEmail}`, {
    id: 'email',
    header: ({ column }) => (
      <DataTableColumnHeader
        column={column}
        className='justify-start'
        title='이메일'
      />
    ),
    cell: ({ row }) => {
      return (
        <div className='text-left whitespace-nowrap'>
          {row.original.memberEmail}
        </div>
      );
    },
  }),
  columnHelper.accessor((row) => [row.hospitalNm, row.prmdNm], {
    id: 'affiliation',
    header: ({ column }) => (
      <DataTableColumnHeader
        column={column}
        className='justify-start'
        title='소속'
      />
    ),
    cell: ({ row }) => {
      return (
        <div className='text-left whitespace-nowrap'>
          {row.original.hospitalNm || row.original.prmdNm}
        </div>
      );
    },
    enableSorting: true,
  }),
  columnHelper.accessor((row) => `${row.authorCodeNm}`, {
    id: 'info',
    header: ({ column }) => (
      <DataTableColumnHeader
        column={column}
        className='justify-start'
        title='신청권한'
      />
    ),
    cell: ({ row }) => {
      return (
        <div className='text-left whitespace-nowrap'>
          {row.original.authorCodeNm}
        </div>
      );
    },
    enableSorting: true,
  }),
  columnHelper.accessor((row) => `${row.memberStatus}`, {
    id: 'approved',
    header: ({ column }) => (
      <DataTableColumnHeader
        column={column}
        className='justify-start'
        title='승인여부'
      />
    ),
    cell: ({ row }) => {
      return (
        <Switch className='float-left'
          checked={row.original.memberStatus === '22'}
          onCheckedChange={(checked) => {
            if (onApprovedChange) {
              onApprovedChange(row.original.memberID, checked ? '22' : '11');
            }
          }}
        />
      );
    },
    filterFn: (row, _columnId, filterValue) => {
      const value = row.original.memberStatus;
      return filterValue === 'all' || filterValue === value
    },
    enableSorting: true,
  }),
  columnHelper.accessor((row) => `${row.approveDt}`, {
    id: 'joinDate',
    header: ({ column }) => (
      <DataTableColumnHeader
        column={column}
        className='justify-start'
        title='가입일'
      />
    ),
    cell: ({ row }) => {
      return (
        <div className='text-left whitespace-nowrap'>
          {row.original.approveDt ? dayjs(row.original.approveDt).format('YYYY-MM-DD') : ''}
        </div>
      );
    },
    enableSorting: true,
  })
];
