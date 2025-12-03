import { DataTableColumnHeader } from '@/components/@global/global-data-table-column-header';
import { Badge } from '@/components/ui/badge';
import { CASE_MAIN_CASE_TYPE } from '@/domain/case/const/const-case-main';
// import { Badge } from '@/components/ui/badge';
// import { CASE_MAIN_CASE_TYPE } from '@/domain/case/const/const-case-main';
// import { formatDateYMD } from '@/utils/date-format';
import { CaseMainSchema } from '@/domain/case/schema/case-main-schema';
import { createColumnHelper } from '@tanstack/react-table';
import dayjs from 'dayjs';
import { LockKeyhole, LockKeyholeOpen } from 'lucide-react';

const columnHelper = createColumnHelper<CaseMainSchema>();

export const caseMainColumnDef = [
  // columnHelper.accessor('caseId', {
  //   id: 'caseId',
  //   header: ({ column }) => (
  //     <DataTableColumnHeader
  //       title='순번'
  //       column={column}
  //       className='justify-start'
  //     />
  //   ),
  //   cell: ({ row }) => {
  //     const { caseId } = row.original;
  //     if (!caseId) {
  //       return null;
  //     }
  //     return <div className='text-left'>{caseId}</div>;
  //   },
  //   enableSorting: true,
  //   size: 150
  // }),

  columnHelper.accessor('firstRegisterDateTime', {
    id: 'firstRegisterDateTime',
    header: ({ column }) => (
      <DataTableColumnHeader
        title='작성일'
        column={column}
        className='justify-start'
      />
    ),
    cell: ({ row }) => {
      const { firstRegisterDateTime } = row.original;
      if (!firstRegisterDateTime) {
        return null;
      }
      return <div className='text-left'>{firstRegisterDateTime}</div>;
    },
    filterFn: (row, columnId, filterValue) => {
      const cellValue = dayjs(row.getValue(columnId));
      const { startDate, endDate } = filterValue || {};
      if (!startDate || !endDate) return true;
      const start = dayjs(startDate);
      const end = dayjs(endDate);
      return (
        cellValue.isSameOrAfter(start, 'day') &&
        cellValue.isSameOrBefore(end, 'day')
      );
    },
    enableSorting: true,
    size: 100
  }),
  columnHelper.accessor('caseType', {
    header: ({ column }) => (
      <DataTableColumnHeader title='구분' column={column} />
    ),
    cell: ({ row }) => {
      const { caseType } = row.original;
      if (caseType === CASE_MAIN_CASE_TYPE.HOSPITAL) {
        return (
          <div className='flex justify-center items-center'>
            <Badge className='bg-[#404040] text-[#FF889B] rounded-sm w-20 flex justify-center items-center hover:bg-[#404040]'>
              병원
            </Badge>
          </div>
        );
      }
      if (caseType === CASE_MAIN_CASE_TYPE.PRMD) {
        return (
          <div className='flex justify-center items-center'>
            <Badge className='bg-[#404040] text-[#419EFF] rounded-sm w-20 flex justify-center items-center hover:bg-[#404040]'>
              소방안전본부
            </Badge>
          </div>
        );
      }
    },
    enableSorting: false,
    size: 90
  }),
  columnHelper.accessor('transferReceiverName', {
    id: 'transferReceiverName',
    header: ({ column }) => (
      <DataTableColumnHeader
        title='받는이'
        column={column}
        className='justify-start'
      />
    ),
    cell: ({ row }) => {
      const { transferReceiverName } = row.original;
      if (!transferReceiverName) {
        return <div className='text-left'>미정</div>;
      }
      return <div className='text-left'>{transferReceiverName}</div>;
    },
    enableSorting: true,
    size: 110
  }),
  columnHelper.accessor('caseSubject', {
    id: 'caseSubject',
    header: ({ column }) => (
      <DataTableColumnHeader
        title='제목'
        column={column}
        className='justify-start'
      />
    ),
    cell: ({ row }) => {
      const { caseSubject, locked, commentCount, readable, editable } =
        row.original;

      const isLockedAndReadable = locked && readable;
      const isLockedAndNotReadable = locked && !readable;

      if (!caseSubject) {
        return <div>미정</div>;
      }

      // 내가 작성한지는 editable 속성으로 확인
      /**
       * locked == true && readable == true 
  : unlock 아이콘
       */
      /**
       * locked == true && readable == false 
  : lock 아이콘 + 비밀번호 확인 모달창
       */
      /**
       * ----- 내글 표현  
editable 이면 내가 작성한 글로 표현
       */
      return (
        <div className='flex items-center gap-2 justify-start'>
          {editable && (
            <span className='text-xs text-yellow-400 bg-[#404040] font-bold p-[2px] px-2 rounded-md'>
              내 글
            </span>
          )}
          <p className='truncate sm:max-w-[140px] md:max-w-[400px] xl:max-w-full min-w-0'>
            {caseSubject}
          </p>
          {isLockedAndNotReadable && (
            <LockKeyhole className='size-4 flex-shrink-0 w-4 text-[#b2b2b2]' />
          )}{' '}
          {/* unlock icon */}
          {isLockedAndReadable && (
            <LockKeyholeOpen className='size-4 flex-shrink-0 w-4 text-[#b2b2b2]' />
          )}{' '}
          {/* lock icon with modal elsewhere */}
          {commentCount > 0 && (
            <span className='flex items-center gap-1 opacity-75'>
              <img
                src='patient/images/ico_comment-dots.png'
                alt='댓글'
                className='w-4'
              />
              {commentCount}
            </span>
          )}
        </div>
      );
    },
    enableSorting: true,
    size: 400
  }),
  columnHelper.accessor('writerGroupName', {
    id: 'writerGroupName',
    header: ({ column }) => (
      <DataTableColumnHeader
        title='작성자'
        column={column}
        className='justify-start'
      />
    ),
    cell: ({ row }) => {
      const { writerName } = row.original;
      if (!writerName) {
        return null;
      }
      return <div className='text-left'>{writerName}</div>;
    },
    enableSorting: true,
    size: 150
  })
  // columnHelper.accessor('writerName', {
  //   id: 'writerName',
  //   header: ({ column }) => (
  //     <DataTableColumnHeader
  //       title='조회수'
  //       column={column}
  //       className='justify-start'
  //     />
  //   ),
  //   cell: ({ row }) => {
  //     const { writerName } = row.original;
  //     if (!writerName) {
  //       return null;
  //     }
  //     return <div className='text-left'>0000</div>;
  //   },
  //   enableSorting: true,
  //   size: 150
  // })
];
