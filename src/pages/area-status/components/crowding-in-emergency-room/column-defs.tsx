import { DataTableColumnHeader } from '@/components/@global/global-data-table-column-header';
import { V2EmergencySchema } from '@/domain/area-status/schema/v2-emergency';
import { createColumnHelper } from '@tanstack/react-table';

const columnHelper = createColumnHelper<V2EmergencySchema>();

export const crowdingInEmergencyRoomColumnDef = () => [
  columnHelper.accessor((row) => `${row.congestion}`, {
    id: 'crowding',
    header: ({ column }) => (
      <DataTableColumnHeader
        column={column}
        className='justify-center'
        title='혼잡도'
      />
    ),
    cell: ({ row }) => (
      <div className='text-center whitespace-nowrap overflow-hidden text-ellipsis'>
        <div className='max-w-[68px] xl:max-w-full truncate'>
          {row.original.congestion}
        </div>
      </div>
    ),
    enableSorting: false,
  }),

  columnHelper.accessor((row) => `${row.emptyBed}`, {
    id: 'remainingHospitalBed',
    header: ({ column }) => (
      <DataTableColumnHeader
        column={column}
        className='justify-center'
        title='남은 병상 현황'
      />
    ),
    cell: ({ row }) => {
      return (
        <div className='text-center whitespace-nowrap'>
          {row.original.emptyBed}
        </div>
      );
    },
    enableSorting: false,
  }),

  columnHelper.accessor((row) => `${row.acceptPatient}`, {
    id: 'numberOfHospitalizations',
    header: ({ column }) => (
      <DataTableColumnHeader
        column={column}
        className='justify-center'
        title='수용환자 수(최근 1시간)'
      />
    ),
    cell: ({ row }) => {
      return (
        <div className='text-center whitespace-nowrap'>
          {row.original.acceptPatient}
        </div>
      );
    },
    enableSorting: false,
  }),
];
