import { DataTableColumnHeader } from '@/components/@global/global-data-table-column-header';
import { REPLACE_EMPTY } from '@/domain/patient/schema/patient-input-field-schema';
import { TransferIncomingSchema } from '@/domain/transfer/schema/transfer-patient-fetch-schema';
import { formatDateTimeInTransferDataTable } from '@/utils/date-format';
import { ColumnDef, createColumnHelper } from '@tanstack/react-table';
import { TRANSFER_STATUS_COLUMN_MAP } from '../../../const/status';
import { getTransferIncomingDataTableResponseStatusColor } from '../../../utils/status-color';
import dayjs from 'dayjs';

const columnHelper = createColumnHelper<TransferIncomingSchema>();

export const incomingColumnDef = [
  // 1. 의뢰일시
  columnHelper.accessor('patient.referrerDt', {
    id: 'referrerDt',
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
    filterFn: (row, columnId, filterValue) => {
      const cellValue = dayjs(row.getValue(columnId)).format('YYYY/MM/DD');
      if (filterValue[0] && filterValue[1]) {
        return cellValue >= filterValue[0] && cellValue <= filterValue[1];
      }
      return true;
    },
    size: 150,

    sortDescFirst: true
  }),

  // // 2. 응답상태 (responseStatusCodeName)
  // columnHelper.accessor('response.responseStatusCodeName', {
  //   id: 'responseStatus',
  //   header: ({ column }) => (
  //     <DataTableColumnHeader
  //       column={column}
  //       title='응답상태'
  //       className='justify-start'
  //     />
  //   ),
  //   cell: (props) => {
  //     const { responseStatusCodeName } = props.row.original.response;
  //     const displayResponse =
  //       TRANSFER_STATUS_COLUMN_MAP.INCOMING_TABLE_COLUMN.responseStatusEnumName[
  //         responseStatusCodeName as keyof typeof TRANSFER_STATUS_COLUMN_MAP.INCOMING_TABLE_COLUMN.responseStatusEnumName
  //       ];
  //     return (
  //       <div
  //         className={cn(
  //           getTransferIncomingDataTableResponseStatusColor(displayResponse)
  //         )}>
  //         {responseStatusCodeName ? displayResponse : '무응답'}
  //       </div>
  //     );
  //   },
  //   size: 150,

  //   enableSorting: false,
  //   filterFn: 'equals'
  // }),

  // 3. 전원상태 (requestStatusCodeName)
  columnHelper.accessor('response.responseStatusCodeName', {
    id: 'responseStatusCodeName',
    header: ({ column }) => (
      <DataTableColumnHeader
        column={column}
        title='전원상태'
        className='justify-start'
      />
    ),
    cell: (props) => {
      const { responseStatusCodeName } = props.row.original.response;
      const { requestStatusCodeName } = props.row.original.patient;
      const displayResponse =
        TRANSFER_STATUS_COLUMN_MAP.INCOMING_TABLE_COLUMN.responseStatusEnumName[
          responseStatusCodeName as keyof typeof TRANSFER_STATUS_COLUMN_MAP.INCOMING_TABLE_COLUMN.responseStatusEnumName
        ];
      return (
        <>
          <div className='flex flex-col'>
            <span
              className={getTransferIncomingDataTableResponseStatusColor(
                displayResponse
              )}>
              {responseStatusCodeName ? displayResponse : '무응답'}
            </span>
            <span>{requestStatusCodeName ?? '-'}</span>
          </div>
        </>
      );
    },
    size: 150,

    enableSorting: false,
    filterFn: 'equals'
  }),

  // 4. 의뢰병원
  columnHelper.accessor('patient.requestHospitalName', {
    id: 'patient.requestHospitalName',
    header: ({ column }) => (
      <DataTableColumnHeader
        column={column}
        title='의뢰병원'
        className='justify-start pl-1'
      />
    ),
    cell: (props) => {
      const { row } = props;
      const { requestStatusCodeName, requestHospitalName } =
        row.original.patient;
      return (
        <div
          className={`${requestStatusCodeName === '취소' ? 'line-through' : ''}text-left whitespace-nowrap`}>
          {requestHospitalName ?? REPLACE_EMPTY.REPLACE_LABEL}
        </div>
      );
    },
    size: 150,
    enableSorting: false
  }),

  // 5. 환자기본정보 (이름, 나이, 성별)
  columnHelper.accessor(
    (row) => {
      // format data excel export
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
            ')'
          : '');
      const value2 = displayItems.length > 0 ? displayItems.join(' / ') : '';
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
            {value?.[0] && <div>{value?.[0]}</div>}
            {value?.[1] && <div>{value?.[1]}</div>}
          </div>
        );
      },
      size: 150,

      enableSorting: false
    }
  ),

  // // 6. 진단명
  // columnHelper.accessor('patient.diagnosis', {
  //   id: 'patient.diagnosis',
  //   header: ({ column }) => (
  //     <DataTableColumnHeader
  //       column={column}
  //       title='진단명'
  //       className='justify-start'
  //     />
  //   ),
  //   cell: (props) => {
  //     const { diagnosis, requestStatusCodeName } = props.row.original.patient;
  //     return (
  //       <div
  //         className={`${requestStatusCodeName === '취소' ? 'line-through' : ''}text-left`}>
  //         {diagnosis ?? REPLACE_EMPTY.REPLACE_LABEL}
  //       </div>
  //     );
  //   },
  //   size: 150,

  //   enableSorting: false
  // }),

  // // 7. 증상
  // columnHelper.accessor('patient.symptoms', {
  //   id: 'patient.symptoms',
  //   header: ({ column }) => (
  //     <DataTableColumnHeader
  //       column={column}
  //       title='증상'
  //       className='justify-start'
  //     />
  //   ),
  //   cell: (props) => {
  //     const { symptoms, requestStatusCodeName } = props.row.original.patient;
  //     return (
  //       <div
  //         className={`${requestStatusCodeName === '취소' ? 'line-through' : ''}text-left`}>
  //         {symptoms ?? REPLACE_EMPTY.REPLACE_LABEL}
  //       </div>
  //     );
  //   },
  //   size: 150,

  //   enableSorting: false
  // }),

  // 8. 최종확정병원
  columnHelper.accessor('patient.confirmedHospitalName', {
    id: 'patient.confirmedHospitalName',
    header: ({ column }) => (
      <DataTableColumnHeader
        column={column}
        title='확정병원'
        className='justify-start'
      />
    ),
    cell: (props) => {
      const { row } = props;
      const { confirmedHospitalName, requestStatusCodeName } =
        row.original.patient;
      return (
        <div
          className={`${requestStatusCodeName === '취소' ? 'line-through' : ''}text-left`}>
          {confirmedHospitalName ?? REPLACE_EMPTY.REPLACE_LABEL}
        </div>
      );
    },
    size: 150,

    enableSorting: false,
    sortDescFirst: true
  })
] as ColumnDef<TransferIncomingSchema>[];
