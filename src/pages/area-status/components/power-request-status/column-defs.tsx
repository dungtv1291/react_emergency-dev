import { DataTableColumnHeader } from '@/components/@global/global-data-table-column-header';
import { V2EmergencyTransferSchema } from '@/domain/area-status/schema/v2-emergency-transfer';
import { createColumnHelper } from '@tanstack/react-table';
// import { PowerStatus } from '../../const';
import { ResponseGlobalCommListSchema } from '@/global-schema/global-comm-list/globalcomm-list-schema';
const columnHelper = createColumnHelper<V2EmergencyTransferSchema>();

export const powerRequestStatusColumnDef = (responseTransferStatus: ResponseGlobalCommListSchema, requestTransferStatus: ResponseGlobalCommListSchema) => [
  columnHelper.accessor((row) => `${row.patient.referrerDt}`, {
    id: 'incomingTime',
    header: ({ column }) => (
      <DataTableColumnHeader
        column={column}
        className='justify-start'
        title='의뢰일시'
      />
    ),
    cell: ({ row }) => (
      <div className='text-left whitespace-nowrap overflow-hidden text-ellipsis'>
        <div className='max-w-[68px] xl:max-w-full truncate'>
          {row.original.patient.referrerDt}
        </div>
      </div>
    ),
    enableSorting: true
  }),

  columnHelper.accessor(
    (row) => {
      const id = row.patient.requestStatusCodeId
      return responseTransferStatus.find(f=>f?.id === id)?.codeName || '';
    },
    {
      id: 'status',
      header: ({ column }) => (
        <DataTableColumnHeader
          column={column}
          className='justify-start'
          title='응답상태'
        />
      ),
      cell: ({ row }) => {
        const id = row.original.patient.requestStatusCodeId 
        return (
          <div
            className={`text-left whitespace-nowrap`}>
            {responseTransferStatus.find(f=>f?.id === id)?.codeName}
          </div>
        );
      },
      enableGlobalFilter: true,
      enableSorting: true
    }
  ),

  columnHelper.accessor(
    (row) => {
      const key = row.patient.requestStatusCodeId
      return requestTransferStatus.find(f=>f?.id === key)?.codeName || '';
    },
    {
      id: 'type',
      header: ({ column }) => (
        <DataTableColumnHeader
          column={column}
          className='justify-start'
          title='전원상태'
        />
      ),
      cell: ({ row }) => {
        const id = row.original.patient.requestStatusCodeId
        return (
          <div
            className={`text-left whitespace-nowrap`}>
            {requestTransferStatus.find(f=>f?.id === id)?.codeName}
          </div>
        );
      },
      enableSorting: true
    }
  ),

  columnHelper.accessor((row) => `${row.patient.requestHospitalName}`, {
    id: 'from',
    header: ({ column }) => (
      <DataTableColumnHeader
        column={column}
        className='justify-start'
        title='의뢰병원'
      />
    ),
    cell: ({ row }) => {
      return (
        <div className='text-left whitespace-nowrap'>
          {row.original.patient.requestHospitalName}
        </div>
      );
    },
    enableSorting: true
  }),
  columnHelper.accessor((row) => [row.patient.patientName, row.patient.patientAge, row.patient.patientGenderCodeId], {
    id: 'to',
    header: ({ column }) => (
      <DataTableColumnHeader
        column={column}
        className='justify-start'
        title='환자기본정보'
      />
    ),
    cell: ({ row }) => {
      const { patientName, patientAge, patientGenderCodeId } = row.original.patient;
      return (
        <div className='text-left whitespace-nowrap'>
          {patientName}({patientAge ? patientAge+ '/' : ''} {patientGenderCodeId === 1 ? 'M' : 'F'})
        </div>
      );
    },
    enableSorting: true
  }),
  columnHelper.accessor((row) => [row.patient.vitalSigns, row.patient.consciousnessCodeId], {
    id: 'patient',
    header: ({ column }) => (
      <DataTableColumnHeader
        column={column}
        className='justify-start'
        title='진단명'
      />
    ),
    cell: ({ row }) => {
      return (
        <div className='text-left whitespace-nowrap'>
          {row.original.patient.vitalSigns} / {row.original.patient.consciousnessCodeId}
        </div>
      );
    },
    enableSorting: true
  }),
  columnHelper.accessor((row) => `${row.patient.symptoms}`, {
    id: 'etc',
    header: ({ column }) => (
      <DataTableColumnHeader
        column={column}
        className='justify-start'
        title='증상'
      />
    ),
    cell: ({ row }) => {
      return (
        <div className='text-left whitespace-nowrap'>
          {row.original.patient.symptoms}
        </div>
      );
    },
    enableSorting: true
  }),

  columnHelper.accessor((row) => `${row.patient.confirmedHospitalName}`, {
    id: 'etcx',
    header: ({ column }) => (
      <DataTableColumnHeader
        column={column}
        className='justify-start'
        title='최종확정병원'
      />
    ),
    cell: ({ row }) => {
      return (
        <div className='text-left whitespace-nowrap'>
          {row.original.patient.confirmedHospitalName}
        </div>
      );
    },
    enableSorting: true
  })
];
