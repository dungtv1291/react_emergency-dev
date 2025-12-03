import { DataTableColumnHeader } from '@/components/@global/global-data-table-column-header';
import { Checkbox } from '@/components/ui/checkbox';
import { REPLACE_EMPTY } from '@/domain/patient/schema/patient-input-field-schema';
import { TransferRequestAvailablePatientSchema } from '@/domain/transfer/schema/transfer-request-available-patient-fetch-patient';
import { formatDateTimeInTransferDataTable } from '@/utils/date-format';
import { createColumnHelper } from '@tanstack/react-table';

export const columnHelper =
  createColumnHelper<TransferRequestAvailablePatientSchema>();

export const patientInformationColumnDef = [
  columnHelper.accessor('referrerDt', {
    id: 'referrerDt',
    header: ({ column }) => (
      <DataTableColumnHeader
        column={column}
        title='의뢰일시'
        className='justify-start w-fit'
        buttonProps={{ size: 'lg' }}
      />
    ),
    cell: (props) => {
      const { row } = props;
      const referrerDt = row.original.referrerDt;

      return (
        <div className='w-20 whitespace-normal'>
          {formatDateTimeInTransferDataTable(referrerDt)}
        </div>
      );
    },
    sortDescFirst: true,
    meta: {
      rowSpan: 2 // 디자인으로 인한 row 병합
    }
  }),
  columnHelper.accessor((row) => [row.name, row.age, row.genderCodeNm], {
    id: 'patientInfo',
    header: ({ column }) => (
      <DataTableColumnHeader
        column={column}
        title='환자정보'
        className='justify-start'
      />
    ),
    cell: (props) => {
      const { row } = props;
      const { name, age, genderCodeNm } = row.original;
      return (
        <div className='text-left whitespace-nowrap w-36'>
          <div>
            {name ?? REPLACE_EMPTY.REPLACE_LABEL}
            {(age && String(age).length > 0) ||
            (genderCodeNm && genderCodeNm.length > 0) ? (
              <>
                ({age ?? REPLACE_EMPTY.REPLACE_LABEL},
                {genderCodeNm ?? REPLACE_EMPTY.REPLACE_LABEL})
              </>
            ) : null}
            {''}
          </div>
        </div>
      );
    },
    enableSorting: false,
    size: 130
  }),
  columnHelper.accessor('isolationNeeded', {
    id: 'isolationNeeded',
    header: ({ column }) => (
      <DataTableColumnHeader
        column={column}
        title='격리'
        className='justify-center'
      />
    ),
    cell: (props) => {
      const { row } = props;
      const isolationNeeded = row.original.isolationNeeded ?? false;
      return (
        <div className='flex justify-center mr-2.5 translate-y-1'>
          <Checkbox
            checked={isolationNeeded}
            className='flex justify-center  items-center bg-[#8A8A8A] border-none w-5 h-5'
          />
        </div>
      );
    },
    enableSorting: false,
    size: 80
  }),
  columnHelper.accessor('departmentName', {
    id: 'departmentName',
    header: ({ column }) => (
      <DataTableColumnHeader
        column={column}
        title='진료과'
        className='justify-start'
      />
    ),
    cell: (props) => {
      const { row } = props;
      const departmentName = row.original.departmentName;
      if (!departmentName) return <div className='pl-2'>-</div>;
      return (
        <div className='whitespace-nowrap text-left'>{departmentName}</div>
      );
    },
    enableSorting: false,
    size: 120
  }),
  columnHelper.accessor('severityCodeNm', {
    id: 'severityCodeNm',
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title='중증도' />
    ),
    cell: (props) => {
      const { row } = props;
      const severityCodeNm = row.original.severityCodeNm;
      if (!severityCodeNm) return <div className='text-center'>-</div>;
      return <div className='text-center'>{severityCodeNm}</div>;
    },
    enableSorting: false
  }),
  // columnHelper.accessor(
  //   (row) => [row.referralReason, row.symptoms, row.vitalSigns, row.diagnosis],
  //   {
  //     id: 'referralReason',
  //     header: ({ column }) => (
  //       <DataTableColumnHeader column={column} title='의식상태' />
  //     ),
  //     cell: (props) => {
  //       const { row } = props;
  //       const { referralReason, symptoms, vitalSigns, diagnosis } =
  //         row.original;
  //       const replace = vitalSigns?.replace(/-/g, '');
  //       return (
  //         <div
  //           className={`truncate text-left whitespace-normal overflow-hidden text-ellipsis line-clamp-3 max-h-16 min-w-[300px] max-w-[300px] pr-3  dark:text-[#969696]`}>
  //           <div>
  //             {' '}
  //             {/*  증상/진단/활력징후 한줄 처리 */}
  //             {symptoms && (
  //               <div className=' min-w-[300px] truncate'>
  //                 {symptoms ? `${symptoms}` : REPLACE_EMPTY.REPLACE_LABEL}
  //               </div>
  //             )}
  //             {diagnosis ||
  //               (Number(replace) !== 0 && (
  //                 <div className='min-w-[300px] truncate'>
  //                   {diagnosis ? `/${diagnosis}` : REPLACE_EMPTY.REPLACE_LABEL}
  //                   {Number(replace) === 0
  //                     ? REPLACE_EMPTY.REPLACE_LABEL
  //                     : `/${vitalSigns}`}
  //                 </div>
  //               ))}
  //           </div>
  //           {/* 의뢰사유 3줄 처리 */}
  //           <div className='min-w-[300px] truncate'>{referralReason}</div>
  //         </div>
  //       );
  //     },
  //     enableSorting: false,
  //     filterFn: 'arrIncludesSome',
  //     enableHiding: true,
  //     meta: {
  //       colSpan: 4 // 디자인으로 인한 col 병합
  //     }
  //   }
  // )
];
