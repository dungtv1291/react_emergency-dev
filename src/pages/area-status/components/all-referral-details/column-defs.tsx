import { DataTableColumnHeader } from '@/components/@global/global-data-table-column-header';
import { Button } from '@/components/ui/button';
import { createColumnHelper } from '@tanstack/react-table';
import {
  // closeGlobalDialog,
  openGlobalDialog
} from '@/global-state/store/use-global-dialog-store';
import { TransferRequest } from './transfer-request';
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger
} from '@/components/ui/tooltip';
import { V2EmergencyHospitalUnion } from '@/domain/area-status/schema/v2-emergency-hospital';

const columnHelper = createColumnHelper<V2EmergencyHospitalUnion>();

export const allReferralDetailsColumnDef = () => [
  // columnHelper.accessor((row) => `${row.classification}`, {
  //   id: 'classification',
  //   header: ({ column }) => (
  //     <DataTableColumnHeader
  //       column={column}
  //       className='justify-start'
  //       title='분류'
  //     />
  //   ),
  //   cell: ({ row }) => (
  //     <div className='text-left whitespace-nowrap overflow-hidden text-ellipsis'>
  //       <div className='max-w-[68px] xl:max-w-full truncate'>
  //         {row.original.classification}
  //       </div>
  //     </div>
  //   ),
  //   enableSorting: true,
  // }),

  columnHelper.accessor((row) => `${row.hospitalNm}`, {
    id: 'hospitalName',
    header: ({ column }) => (
      <DataTableColumnHeader
        column={column}
        className='justify-start'
        title='병원명'
      />
    ),
    cell: ({ row }) => {
      return (
        <div className='text-left whitespace-nowrap'>
          {row.original.hospitalNm}
        </div>
      );
    },
    enableSorting: true
  }),

  columnHelper.accessor((row) => `${row.emptyBed}`, {
    id: 'remainingBeds',
    header: ({ column }) => (
      <DataTableColumnHeader
        column={column}
        className='justify-start'
        title='남은 병상'
      />
    ),
    cell: ({ row }) => {
      return (
        <Tooltip>
          <TooltipTrigger asChild>
            <span className='float-left whitespace-nowrap'>
              {row.original.emptyBed}
            </span>
          </TooltipTrigger>
          <TooltipContent
            side='right'
            sideOffset={20}
            className='text-xs bg-black dark:text-gray-300 border border-[#777777] overflow-visible relative'>
            <span
              className='absolute top-8 -left-[18px] w-0 h-0 
                        border-l-[12px] border-r-[12px] border-b-[12px] 
                        border-l-transparent border-r-transparent border-b-[#0d0d0d] z-10 -rotate-90'
            />
            {/* Inner Triangle Layer */}
            <span
              className='absolute top-8 -left-[20px] w-0 h-0 
                        border-l-[13px] border-r-[13px] border-b-[12px] 
                        border-l-transparent border-r-transparent border-b-[#777777] z-0 -rotate-90'
            />
            
            <div className='grid grid-cols-2 gap-2 relative'>

              <span>총 병상</span>
              <span>{row.original.totalBed && Number.isInteger(Number(row.original.totalBed))
                  ? String(row.original.totalBed).padStart(2, '0')
                  : '00'}
              </span>
              <span>현재 병상</span>
              <span>
                {'occupyBed' in row.original && Number.isInteger(Number(row.original.occupyBed))
                  ? String(row.original.occupyBed).padStart(2, '0')
                  : '00'}
              </span>
              <span>예약 병상</span>
              <span>
                {'reserveBed' in row.original && Number.isInteger(Number(row.original.reserveBed))
                  ? String(row.original.reserveBed).padStart(2, '0')
                  : '00'}
              </span>
            </div>
          </TooltipContent>
        </Tooltip>
      );
    },
    enableSorting: true
  }),
  columnHelper.accessor(
    (row) =>
      `${'acceptPatient' in row ? ((row as any).acceptPatient ?? '') : ''}`,
    {
      id: 'numberOfPatients',
      header: ({ column }) => (
        <DataTableColumnHeader
          column={column}
          className='justify-start'
          title='수용환자 수 (최근 1시간)'
        />
      ),
      cell: ({ row }) => {
        return (
          <div className='text-left whitespace-nowrap'>
            {'acceptPatient' in row.original
              ? ((row.original as any).acceptPatient ?? '')
              : ''}
          </div>
        );
      },
      enableSorting: true
    }
  ),
  columnHelper.accessor(() => ``, {
    id: 'inUse',
    header: ({ column }) => (
      <DataTableColumnHeader
        column={column}
        className='justify-center'
        title='전원문의'
      />
    ),
    cell: (row) => {
      return (
        <Button
          variant='destructive'
          size='sm'
          onClick={() => {
            openGlobalDialog(TransferRequest, {
              hospitalId: row.row.original.hospitalId ?? '',
              hospitalNm: row.row.original.hospitalNm ?? '',
              dialogContentProps: {
                className:
                  'max-h-[90dvh] flex flex-col gap-2 overflow-auto p-4 min-w-[1200px]',
                title: '전원 요청 내용'
              }
            });
          }}>
          전원문의
        </Button>
      );
    },
    enableSorting: false
  })
];
