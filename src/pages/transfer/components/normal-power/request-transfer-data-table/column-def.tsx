import { DataTableColumnHeader } from '@/components/@global/global-data-table-column-header';
import { REPLACE_EMPTY } from '@/domain/patient/schema/patient-input-field-schema';
import { TransferRequestSchema } from '@/domain/transfer/schema/transfer-patient-fetch-schema';
import { formatDateTimeInTransferDataTable } from '@/utils/date-format';
import { ColumnDef, createColumnHelper } from '@tanstack/react-table';
import { SquareMinus, SquarePlus } from 'lucide-react';
import { TRANSFER_STATUS_COLUMN_MAP } from '../../../const/status';
import { getTransferRequestDataTableRequestStatusColor } from '../../../utils/status-color';
import dayjs from 'dayjs';

const columnHelper = createColumnHelper<TransferRequestSchema>();

export const requestColumnDef = [
  columnHelper.accessor('patient.referrerDt', {
    id: 'patient.referrerDt',
    header: ({ column }) => (
      <DataTableColumnHeader
        column={column}
        title='의뢰일시'
        buttonProps={{ size: 'lg' }}
      />
    ),
    cell: (props) => {
      const { row } = props;
      const referrerDt = row.original.patient.referrerDt;
      return (
        <div className='w-fit whitespace-normal text-left'>
          {formatDateTimeInTransferDataTable(referrerDt)}
        </div>
      );
    },
    filterFn: (row: any, columnId: string, filterValue: [string, string]) => {
      if (filterValue[0] && filterValue[1]) {
        const cellValue = dayjs(row.getValue(columnId)).format('YYYY/MM/DD');
        return cellValue >= filterValue[0] && cellValue <= filterValue[1];
      }
      return true;
    },
    sortDescFirst: true
  }),
  columnHelper.accessor('patient.requestStatusCodeName', {
    id: 'patient.requestStatusEnumName',
    header: ({ column }) => (
      <DataTableColumnHeader
        column={column}
        title='진행상태'
        className='justify-start'
      />
    ),
    cell: (props: { row: any }) => {
      const { row } = props;
      const { requestStatusCodeName } = row.original.patient;
      const display =
        TRANSFER_STATUS_COLUMN_MAP.REQUEST_TABLE_COLUMN.requestStatusEnumName[
          requestStatusCodeName as keyof typeof TRANSFER_STATUS_COLUMN_MAP.REQUEST_TABLE_COLUMN.requestStatusEnumName
        ];
      return (
        <div
          className={`flex items-center space-x-1 cursor-pointer ${getTransferRequestDataTableRequestStatusColor(
            requestStatusCodeName
          )}`}
          onClick={(e) => {
            e.stopPropagation();
            row.toggleExpanded();
          }}>
          {row.getIsExpanded() ? (
            <SquareMinus className='h-4 w-4 text-white' />
          ) : (
            <SquarePlus className='h-4 w-4 text-[#989898]' />
          )}
          <span>{display}</span>
        </div>
      );
    },
    enableSorting: false
  }),
  columnHelper.accessor(
    (row: TransferRequestSchema) => {
      const {
        patientName,
        patientAge,
        patientGenderCodeName,
        diagnosis,
        symptoms
      } = row.patient;

      // 각 데이터가 있는 경우만 배열에 추가
      const displayItems = [];

      if (diagnosis) {
        displayItems.push(diagnosis);
      }

      if (symptoms) {
        displayItems.push(symptoms);
      }
      const value1 =
        (patientName ?? REPLACE_EMPTY.REPLACE_LABEL) +
        ((patientAge && String(patientAge).length > 0) ||
        (patientGenderCodeName && patientGenderCodeName.length > 0)
          ? '(' +
            (patientAge ?? REPLACE_EMPTY.REPLACE_LABEL) +
            '/' +
            (patientGenderCodeName ?? REPLACE_EMPTY.REPLACE_LABEL) +
            ')\n'
          : '');

      const value2 =
        displayItems.length > 0
          ? displayItems.join(' / ')
          : '';
      return `${value1}\n${value2}`;
    },
    {
      id: 'patient.basicInfo',
      header: ({ column }) => (
        <DataTableColumnHeader
          column={column}
          title='환자정보'
          className='justify-start'
        />
      ),
      cell: (info) => {
        const value = info
          .getValue()
          .split('\n')
          .filter((item) => item !== '');
        const { requestStatusCodeName } = info.row.original.patient;
        return (
          <div
            className={`${requestStatusCodeName === '취소' ? 'line-through' : ''}text-left`}>
            {value?.[0] && (<div>{value?.[0]}</div>)}
            {value?.[1] && (<div>{value?.[1]}</div>)}
          </div>
        );
      },
      enableSorting: false
    }
  ),
  // columnHelper.accessor('patient.diagnosis', {
  //   id: 'patient.diagnosis',
  //   header: ({ column }) => (
  //     <DataTableColumnHeader
  //       column={column}
  //       title='진단명'
  //       className='justify-start'
  //     />
  //   ),
  //   cell: (props: { row: { original: TransferRequestSchema } }) => {
  //     const { diagnosis } = props.row.original.patient;
  //     return (
  //       <div className='text-left'>
  //         {diagnosis ?? REPLACE_EMPTY.REPLACE_LABEL}
  //       </div>
  //     );
  //   },
  //   enableSorting: false
  // }),
  // columnHelper.accessor('patient.symptoms', {
  //   id: 'patient.symptoms',
  //   header: ({ column }) => (
  //     <DataTableColumnHeader
  //       column={column}
  //       title='증상'
  //       className='justify-start'
  //     />
  //   ),
  //   cell: (props: { row: { original: TransferRequestSchema } }) => {
  //     const { symptoms } = props.row.original.patient;
  //     return (
  //       <div className='text-left'>
  //         {symptoms ?? REPLACE_EMPTY.REPLACE_LABEL}
  //       </div>
  //     );
  //   },
  //   enableSorting: false
  // }),
  columnHelper.accessor('patient.confirmedHospitalName', {
    id: 'patient.confirmedHospitalName',
    header: ({ column }) => (
      <DataTableColumnHeader
        column={column}
        title='확정병원'
        className='justify-start'
      />
    ),
    cell: (props: { row: { original: TransferRequestSchema } }) => {
      const { row } = props;
      const { confirmedHospitalName } = row.original.patient;
      return (
        <div className='text-left'>
          {confirmedHospitalName ?? REPLACE_EMPTY.REPLACE_LABEL}
        </div>
      );
    },
    enableSorting: false
  })
] as ColumnDef<TransferRequestSchema>[];
